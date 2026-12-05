import { useState } from "react";
import Navbar from "../components/Navbar";
import ImageUploader from "../components/ImageUploader";
import CompressionOptions from "../components/CompressionOptions";
import axios from "axios";

function Home() {
  const [targetSize, setTargetSize] = useState(100);
  const [customSize, setCustomSize] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [compressedUrl, setCompressedUrl] = useState(null);
  const [downloadName, setDownloadName] = useState("");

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
      setLoading(true);

      const response = await axios.post(
        " https://compressor-7ltk.onrender.com/api/compress",
        formData,
        {
          responseType: "blob",
        }
      );

      const baseName = selectedImage.name.split(".")[0];

      const url = URL.createObjectURL(response.data);
      const fileName = `compressed_${baseName}.webp`;

      setCompressedUrl(url);
      setDownloadName(fileName);

      // Automatic download
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;

      document.body.appendChild(link);
      link.click();
      link.remove();;


      setTimeout(() => {
        URL.revokeObjectURL(url)
        setSelectedImage(null);

      }, 1000);

    } catch (error) {
      console.error("Compression failed:", error);
      alert("Image compression failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='relative'>
      {loading && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-white/40">
          <div className="w-10 h-10 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
        </div>
      )}
      <Navbar />

      <section className="text-center py-10 px-4">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
          Compress Images Easily
        </h1>

        <p className="mt-3 text-gray-600">
          Reduce Image Size. Preserve Quality.
        </p>
      </section>

      <ImageUploader
        image={selectedImage}
        setImage={(file) => {
          setSelectedImage(file);
          setCompressedUrl(null);
          setDownloadName("");
        }}
      />

      <CompressionOptions
        targetSize={targetSize}
        setTargetSize={setTargetSize}
        customSize={customSize}
        setCustomSize={setCustomSize}
      />

      <div className="text-center mt-8 mb-10 px-4">
        <button
          onClick={handleCompress}
          disabled={loading}
          className="bg-purple-600 hover:bg-purple-700 disabled:opacity-60 text-white font-semibold px-8 py-3 rounded-lg transition"
        >
          {loading ? "Compressing..." : "Compress Image"}
        </button>
        {compressedUrl && (
          <div className="text-center mt-6">
            <h2 className="text-xl font-bold text-green-600">
              Your IMAGES have been compressed!
            </h2>

            <a
              href={compressedUrl}
              download={downloadName}
              className="inline-block mt-4 bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-3 rounded-lg"
            >
              Download Image
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
