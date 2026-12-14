
import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";

import Navbar from "../components/Navbar";
import ImageUploader from "../components/ImageUploader";
import CompressionOptions from "../components/CompressionOptions";

import {
  setTargetSize,
  setCustomSize,
  setLoading,
  setCompressedUrl,
  setDownloadName,
} from "../redux/slices/imageSlice";

function Home() {
  const dispatch = useDispatch();

  const {
    targetSize,
    customSize,
    loading,
    compressedUrl,
    downloadName,
  } = useSelector((state) => state.image);

  const [selectedImage, setSelectedImage] = useState(null);

  // Previous compressed URL cleanup
  useEffect(() => {
    return () => {
      if (compressedUrl) {
        URL.revokeObjectURL(compressedUrl);
      }
    };
  }, [compressedUrl]);

  // Image compression function
  const handleCompress = async () => {
    if (!selectedImage) {
      alert("Please select an image first.");
      return;
    }

    const finalSize =
      targetSize === "custom" ? customSize : targetSize;

    if (!finalSize || Number(finalSize) <= 0) {
      alert("Please enter a valid target size.");
      return;
    }

    const formData = new FormData();

    formData.append("image", selectedImage);
    formData.append("targetSize", finalSize);

    try {
      dispatch(setLoading(true));

      const response = await axios.post(
        "https://compressor-7ltk.onrender.com/api/compress",
        formData,
        {
          responseType: "blob",
        }
      );

      const baseName = selectedImage.name.split(".")[0];

      const url = URL.createObjectURL(response.data);
      const fileName = `compressed_${baseName}.webp`;

      dispatch(setCompressedUrl(url));
      dispatch(setDownloadName(fileName));

      // Automatic download
      const link = document.createElement("a");

      link.href = url;
      link.download = fileName;

      document.body.appendChild(link);
      link.click();
      link.remove();

      setSelectedImage(null);

    } catch (error) {
      console.error("Compression failed:", error);
      alert("Image compression failed. Please try again.");
    } finally {
      dispatch(setLoading(false));
    }
  };

  // Reset previous compression result
  const handleImageChange = (file) => {
    setSelectedImage(file);

    if (compressedUrl) {
      URL.revokeObjectURL(compressedUrl);
    }

    dispatch(setCompressedUrl(null));
    dispatch(setDownloadName(""));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50">

      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="text-center px-4 pt-10 pb-9">

        <h1 className="text-5xl sm:text-6xl font-extrabold text-gray-900">
          Vilo<span className="text-purple-600">Pixel</span>
        </h1>

        <p className="max-w-2xl mx-auto mt-4 text-gray-600 text-base sm:text-xl leading-relaxed">
          Quickly compress your images and PDFs online.
          Reduce file size, keep good quality, and share easily.
        </p>

        {/* Compressor Buttons */}
        <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 mt-12">

          <NavLink
            to="/"
            className="flex items-center justify-center gap-4 rounded-3xl bg-gradient-to-r from-purple-500 to-purple-700 text-white px-5 py-5 text-lg sm:text-xl font-semibold shadow-lg shadow-purple-200"
          >
            <span className="text-3xl">▧</span>
            Image Compressor
          </NavLink>

          <NavLink
            to="/pdf-compressor"
            className="flex items-center justify-center gap-4 rounded-3xl border border-purple-200 bg-white/70 text-gray-900 px-5 py-5 text-lg sm:text-xl font-semibold hover:border-purple-500 transition"
          >
            <span className="text-3xl">📄</span>
            PDF Compressor
          </NavLink>

        </div>
      </section>

      {/* Main Compressor Card */}
      <section className="max-w-7xl mx-auto px-4 pb-16">

        <div className="bg-white/80 border border-purple-200 rounded-3xl shadow-lg shadow-purple-100 p-5 sm:p-8 lg:p-12">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

            {/* Left Illustration */}
            <div className="lg:col-span-4 flex items-center justify-center lg:border-r border-purple-200 lg:min-h-[340px]">

              <div className="text-center">
                <div className="text-8xl sm:text-9xl text-purple-500">
                  🖼️
                </div>

                <p className="text-gray-500 mt-5 text-sm">
                  Compress your images easily
                </p>
              </div>

            </div>

            {/* Right Upload Section */}
            <div className="lg:col-span-8">

              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Image Compressor
              </h2>

              <p className="text-gray-600 text-base sm:text-xl mt-3">
                Upload your image and compress it easily.
              </p>

              <ImageUploader
                image={selectedImage}
                setImage={handleImageChange}
              />

              {/* Compression Options */}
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

              {/* Compress Button */}
              <div className="text-center mt-8">

                <button
                  onClick={handleCompress}
                  disabled={loading || !selectedImage}
                  className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold px-10 py-4 rounded-xl shadow-md transition"
                >
                  {loading ? "Compressing..." : "Compress Image"}
                </button>

                {compressedUrl && (
                  <div className="mt-6">

                    <h3 className="text-xl font-bold text-green-600">
                      Your image has been compressed!
                    </h3>

                    <a
                      href={compressedUrl}
                      download={downloadName}
                      className="inline-block mt-4 bg-purple-600 hover:bg-purple-700 text-white font-semibold px-7 py-3 rounded-xl transition"
                    >
                      Download Image
                    </a>

                  </div>
                )}

              </div>

            </div>
          </div>

          {/* Feature Section */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-14">

            <div className="flex items-center justify-center gap-4">
              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-purple-100 text-purple-600 text-3xl">
                ⚡
              </div>

              <div>
                <h3 className="font-bold text-xl text-gray-900">
                  Fast Compression
                </h3>

                <p className="text-sm text-gray-600 mt-1">
                  Get smaller files in seconds.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-4">
              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-purple-100 text-purple-600 text-3xl">
                🛡️
              </div>

              <div>
                <h3 className="font-bold text-xl text-gray-900">
                  Good Quality
                </h3>

                <p className="text-sm text-gray-600 mt-1">
                  Keep clear and sharp images.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-4">
              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-purple-100 text-purple-600 text-3xl">
                🔒
              </div>

              <div>
                <h3 className="font-bold text-xl text-gray-900">
                  100% Secure
                </h3>

                <p className="text-sm text-gray-600 mt-1">
                  Your files are not stored.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}

export default Home;
