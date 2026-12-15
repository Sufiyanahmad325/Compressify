
import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import PDFUploader from "../components/PDFUploader";

function PDFCompressor() {
  const [pdfFile, setPdfFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [compressedUrl, setCompressedUrl] = useState(null);
  const [error, setError] = useState("");

  const API_URL = "http://127.0.0.1:8000/api/pdf/compress/";

  useEffect(() => {
    return () => {
      if (compressedUrl) URL.revokeObjectURL(compressedUrl);
    };
  }, [compressedUrl]);

  const handleCompress = async () => {
    if (!pdfFile) {
      setError("Please select a PDF first.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const formData = new FormData();
      formData.append("pdf", pdfFile);

      const response = await axios.post(API_URL, formData, {
        responseType: "blob",
      });

      const url = URL.createObjectURL(
        new Blob([response.data], { type: "application/pdf" })
      );

      setCompressedUrl(url);
    } catch (err) {
      console.error(err);
      setError("PDF compression failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-purple-50">

      <section className="px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-purple-950">
            PDF Compressor
          </h1>

          <p className="mt-4 text-gray-600">
            Compress your PDF files easily.
          </p>

          <Link to="/" className="inline-block mt-5 text-purple-700">
            ← Image Compressor
          </Link>

          <div className="mt-10 bg-white rounded-3xl shadow-lg border border-purple-100 p-6 sm:p-8">
            <h2 className="text-2xl font-bold mb-6">
              Upload Your PDF
            </h2>

            <PDFUploader
              pdfFile={pdfFile}
              setPdfFile={(file) => {
                setPdfFile(file);
                setCompressedUrl(null);
                setError("");
              }}
              setError={setError}
            />

            {error && (
              <p className="mt-4 text-red-600 text-sm">{error}</p>
            )}

            <button
              onClick={handleCompress}
              disabled={!pdfFile || loading}
              className="w-full mt-6 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-300 text-white font-semibold py-3 rounded-xl"
            >
              {loading ? "Compressing..." : "Compress PDF"}
            </button>

            {compressedUrl && (
              <a
                href={compressedUrl}
                download={`compressed_${pdfFile.name}`}
                className="block mt-4 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold"
              >
                Download Compressed PDF
              </a>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default PDFCompressor;
