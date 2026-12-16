
function PDFUploader({ pdfFile, setPdfFile, setError }) {
  
  const handleChange = (e) => {
    const file = e.target.files[0];
    setError("");

    if (!file) return;

    if (file.type !== "application/pdf") {
      setError("Please select a valid PDF file.");
      e.target.value = "";
      return;
    }

    if (file.size > 20 * 1024 * 1024) {
      setError("PDF size must be less than 20 MB.");
      e.target.value = "";
      return;
    }

    setPdfFile(file);
  };

  return (
    <div>
      <label className="flex flex-col items-center justify-center min-h-48 border-2 border-dashed border-purple-300 rounded-2xl bg-purple-50 hover:bg-purple-100 cursor-pointer p-6">
        <span className="text-4xl text-purple-600">↑</span>
        <span className="mt-3 font-semibold text-purple-800">
          Click to upload PDF
        </span>
        <span className="text-sm text-gray-500 mt-2">
          PDF only · Maximum 20 MB
        </span>

        <input
          type="file"
          accept=".pdf,application/pdf"
          onChange={handleChange}
          className="hidden"
        />
      </label>

      {pdfFile && (
        <div className="mt-4 flex justify-between items-center bg-purple-50 p-4 rounded-xl">
          <div className="min-w-0">
            <p className="font-medium truncate">{pdfFile.name}</p>
            <p className="text-sm text-gray-500">
              {(pdfFile.size / (1024 * 1024)).toFixed(2)} MB
            </p>
          </div>

          <button
            onClick={() => setPdfFile(null)}
            className="text-red-500 font-medium ml-3"
          >
            Remove
          </button>
        </div>
      )}
    </div>
  );
}

export default PDFUploader;
