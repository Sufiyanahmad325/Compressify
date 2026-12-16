
from django.http import JsonResponse, FileResponse
from django.views.decorators.csrf import csrf_exempt
import os
from django.conf import settings
import pymupdf


@csrf_exempt
def compress_pdf(request):

    # Sirf POST request allow hogi
    if request.method != "POST":
        return JsonResponse({
            "success": False,
            "message": "Only POST method is allowed"
        }, status=405)

    # Check karo ki PDF file upload hui hai ya nahi
    if "pdf" not in request.FILES:
        return JsonResponse({
            "success": False,
            "message": "Please upload a PDF file"
        }, status=400)

    pdf_file = request.FILES["pdf"]

    # File size 20 MB se zyada nahi honi chahiye
    if pdf_file.size > 20 * 1024 * 1024:
        return JsonResponse({
            "success": False,
            "message": "PDF size must be less than 20 MB"
        }, status=400)

    # PDF extension check karo
    if not pdf_file.name.lower().endswith(".pdf"):
        return JsonResponse({
            "success": False,
            "message": "Only PDF files are allowed"
        }, status=400)

    # Actual PDF signature check karo
    if pdf_file.read(5) != b"%PDF-":
        return JsonResponse({
            "success": False,
            "message": "Invalid PDF file"
        }, status=400)

    pdf_file.seek(0)

    # Temporary folder ka path
    temp_folder = os.path.join(
        settings.BASE_DIR,
        "pdf_compressor",
        "temp_pdfs"
    )

    # Folder exist nahi karta to create karo
    os.makedirs(temp_folder, exist_ok=True)

    # PDF ka path banao
    file_path = os.path.join(temp_folder, pdf_file.name)

    # PDF ko folder mein save karo
    with open(file_path, "wb") as file:
        for chunk in pdf_file.chunks():
            file.write(chunk)

    # # PDF ko PyMuPDF se open karo
    # with pymupdf.open(file_path) as doc:
    #     page_count = doc.page_count

    # Compressed PDF ka path
    compressed_path = os.path.join(
        temp_folder,
        "compressed_" + pdf_file.name
    )

    # PDF ko open karo
    with pymupdf.open(file_path) as doc:

        # PDF ke total pages
        page_count = doc.page_count

        # PDF ke andar images compress karo
        doc.rewrite_images(
            dpi_threshold=150,
            dpi_target=120,
            quality=75,
            lossy=True,
            lossless=True,
            color=True,
            gray=True
        )

        # Document closed hai ya nahi check karo
        print("Document closed:", doc.is_closed)

        # Compressed PDF save karo
        doc.save(
            compressed_path,
            garbage=4,
            deflate=True
        )

    # return JsonResponse({
    #     "success": True,
    #     "message": "PDF compressed successfully",
    #     "filename": pdf_file.name,
    #     "size": pdf_file.size,
    #     "total_pages": page_count
    # })


    # Compressed PDF ko frontend par bhejo
    # return FileResponse(
    #     open(compressed_path, "rb"),  # rb means read binary mode
    #     as_attachment=True,   # as_attachment=True means file download hoga
    #     filename="compressed_" + pdf_file.name  # filename parameter sets the name of the downloaded file
    # )

    response = FileResponse(
        open(compressed_path, "rb"),
        as_attachment=True,
        filename="compressed_" + pdf_file.name
    )

    # Download complete hone ke baad temporary files delete hongi
    original_close = response.close

    def cleanup():
        original_close()

        if os.path.exists(file_path):
            os.remove(file_path)

        if os.path.exists(compressed_path):
            os.remove(compressed_path)

    response.close = cleanup

    return response
