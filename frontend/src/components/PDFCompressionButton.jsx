import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import PDFUploader from "../components/PDFUploader";
import {
  compressPdf,
  clearCompression,
} from "../redux/slices/pdfSlice";

function PDFCompressor() {
  const dispatch = useDispatch();
  const [pdfFile, setPdfFile] = useState(null);
  const [error, setError] = useState("");

  const {
    loading,
    compressedUrl,
    downloadName,
    error: compressionError,
  } = useSelector((state) => state.pdf);

  useEffect(() => {
    return () => {
      if (compressedUrl) URL.revokeObjectURL(compressedUrl);
    };
  }, [compressedUrl]);

  const handleCompress = () => {
    if (!pdfFile) {
      setError("Please select a PDF first.");
      return;
    }

    setError("");
    dispatch(compressPdf(pdfFile));
  };

  const displayError = error || compressionError;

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
                dispatch(clearCompression());
                setError("");
              }}
              setError={setError}
            />

            {displayError && (
              <p className="mt-4 text-red-600 text-sm">{displayError}</p>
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
                download={downloadName}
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
