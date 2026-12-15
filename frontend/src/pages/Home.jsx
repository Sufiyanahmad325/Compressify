
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import Navbar from "../components/Navbar";
import ImageUploader from "../components/ImageUploader";
import CompressionOptions from "../components/CompressionOptions";


import {
  compressImage,
  setTargetSize,
  setCustomSize,
  clearCompression,
} from "../redux/slices/imageSlice";
import PDFCompressor from "../components/PDFCompressionButton";

function Home() {
  const dispatch = useDispatch();

  const {
    targetSize,
    customSize,
    loading,
    compressedUrl,
    downloadName,
    error,
  } = useSelector((state) => state.image);

  const [selectedImage, setSelectedImage] = useState(null);
  const [activeCompressor, setActiveCompressor] = useState("image");

  useEffect(() => {
    return () => {
      if (compressedUrl) {
        URL.revokeObjectURL(compressedUrl);
      }
    };
  }, [compressedUrl]);

  const handleImageChange = (image) => {
    setSelectedImage(image);
    dispatch(clearCompression());
  };

  const handleCompress = async () => {
    if (!selectedImage) {
      alert("Please select an image first.");
      return;
    }

    const finalTargetSize =
      customSize.trim() !== ""
        ? Number(customSize)
        : Number(targetSize);

    if (!finalTargetSize || finalTargetSize <= 0) {
      alert("Please enter a valid target size.");
      return;
    }

    try {
      const result = await dispatch(
        compressImage({
          image: selectedImage,
          targetSize: finalTargetSize,
        })
      ).unwrap();

      const link = document.createElement("a");
      link.href = result.compressedUrl;
      link.download = result.downloadName;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

    } catch (err) {
      console.error(err);
      alert(
        typeof err === "string"
          ? err
          : "Image compression failed. Please try again."
      );
    }
  };

  return (
    <div className="min-h-screen bg-purple-50">
      <Navbar />

      {/* Hero Section */}
      <section className="px-4 pt-12 pb-8">
        <div className="max-w-7xl mx-auto text-center">

          <h1 className="text-4xl sm:text-5xl font-bold text-purple-950">
            ViloPixel
          </h1>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto leading-7">
            Compress your images and PDF files easily.
            Reduce file size with just a few clicks.
          </p>

          {/* Compressor Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mt-8">

            <button
              type="button"
              onClick={() => setActiveCompressor("image")}
              className={`px-7 py-3 rounded-full font-semibold transition ${
                activeCompressor === "image"
                  ? "bg-purple-600 text-white shadow-md"
                  : "bg-white text-purple-700 border border-purple-200 hover:bg-purple-100"
              }`}
            >
              Image Compressor
            </button>

            <button
              type="button"
              onClick={() => setActiveCompressor("pdf")}
              className={`px-7 py-3 rounded-full font-semibold transition ${
                activeCompressor === "pdf"
                  ? "bg-purple-600 text-white shadow-md"
                  : "bg-white text-purple-700 border border-purple-200 hover:bg-purple-100"
              }`}
            >
              PDF Compressor
            </button>

          </div>
        </div>
      </section>

      {/* Compressor Components */}
      <section className="px-4 pb-16">
        <div className="max-w-5xl mx-auto">

          {activeCompressor === "image" ? (

            /* Image Compressor */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

              <div className="text-center md:text-left">
                <div className="text-8xl mb-6">🖼️</div>

                <h2 className="text-3xl font-bold text-purple-950">
                  Compress Images Easily
                </h2>

                <p className="text-gray-600 mt-4 leading-7">
                  Upload your image, select your desired target size
                  and compress it in just a few clicks.
                </p>
              </div>

              <div className="bg-white rounded-3xl shadow-lg shadow-purple-100 border border-purple-100 p-6 sm:p-8">

                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  Image Compressor
                </h2>

                <ImageUploader
                  image={selectedImage}
                  setImage={handleImageChange}
                />

                <div className="mt-6">
                  <CompressionOptions
                    targetSize={targetSize}
                    setTargetSize={(value) =>
                      dispatch(setTargetSize(value))
                    }
                    customSize={customSize}
                    setCustomSize={(value) =>
                      dispatch(setCustomSize(value))
                    }
                  />
                </div>

                <button
                  type="button"
                  onClick={handleCompress}
                  disabled={loading || !selectedImage}
                  className="w-full mt-6 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-300 text-white font-semibold py-3 rounded-xl transition"
                >
                  {loading ? "Compressing..." : "Compress Image"}
                </button>

                {error && (
                  <p className="mt-4 text-center text-sm text-red-600">
                    {error}
                  </p>
                )}

                {compressedUrl && (
                  <a
                    href={compressedUrl}
                    download={downloadName}
                    className="block w-full mt-4 bg-green-600 hover:bg-green-700 text-white text-center font-semibold py-3 rounded-xl transition"
                  >
                    Download Compressed Image
                  </a>
                )}

              </div>
            </div>

          ) : (

            /* PDF Compressor */
            <PDFCompressor />

          )}

        </div>
      </section>

      {/* Features - Image Compressor Only */}
      {activeCompressor === "image" && (
        <section className="px-4 pb-16">
          <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">

            <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-purple-100">
              <div className="text-3xl mb-3">⚡</div>
              <h3 className="font-semibold text-gray-800">
                Fast Compression
              </h3>
              <p className="text-sm text-gray-500 mt-2">
                Compress images quickly and easily.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-purple-100">
              <div className="text-3xl mb-3">✨</div>
              <h3 className="font-semibold text-gray-800">
                Good Quality
              </h3>
              <p className="text-sm text-gray-500 mt-2">
                Reduce image size while maintaining quality.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-purple-100">
              <div className="text-3xl mb-3">📁</div>
              <h3 className="font-semibold text-gray-800">
                Easy Download
              </h3>
              <p className="text-sm text-gray-500 mt-2">
                Download your compressed image easily.
              </p>
            </div>

          </div>
        </section>
      )}

    </div>
  );
}

export default Home;
