
import { useEffect, useState } from "react";

function ImageUploader({ image, setImage }) {
  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (!image) {
      setPreview("");
      return;
    }

    const imageUrl = URL.createObjectURL(image);
    setPreview(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);
  }, [image]);

  const handleImageChange = (e) => {
    const selectedImage = e.target.files[0];

    if (!selectedImage) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(selectedImage.type)) {
      alert("Please select JPG, PNG or WebP image.");
      e.target.value = "";
      return;
    }

    setImage(selectedImage);
    e.target.value = "";
  };

  const removeImage = () => {
    setImage(null);
  };

  return (
    <div className="w-full mt-7">

      {!image ? (
        <div className="border-2 border-dashed border-purple-300 rounded-2xl bg-purple-50/50 p-7 sm:p-10 text-center hover:border-purple-500 transition">

          <div className="w-20 h-20 mx-auto rounded-2xl bg-purple-100 flex items-center justify-center text-4xl text-purple-600">
            ↑
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mt-5">
            Drop your image here
          </h2>

          <p className="text-gray-500 mt-2">
            or choose an image from your device
          </p>

          <label className="inline-block mt-6 bg-purple-600 hover:bg-purple-700 text-white font-semibold px-8 py-3 rounded-xl cursor-pointer transition shadow-md">
            Choose Image

            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageChange}
              className="hidden"
            />
          </label>

          <p className="text-xs text-gray-500 mt-5">
            Supported formats: JPG, PNG, WebP
          </p>

        </div>
      ) : (
        <div className="border border-purple-200 rounded-2xl bg-white p-5 sm:p-7 text-center">

          <h2 className="text-xl font-bold text-gray-800 mb-5">
            Selected Image
          </h2>

          <div className="bg-purple-50 rounded-xl p-4">
            <img
              src={preview}
              alt="Selected image preview"
              className="max-h-64 max-w-full mx-auto object-contain rounded-lg"
            />
          </div>

          <p className="text-sm font-semibold text-gray-800 mt-5 break-all">
            {image.name}
          </p>

          <p className="text-sm text-gray-500 mt-2">
            {(image.size / 1024).toFixed(2)} KB
          </p>

          <button
            onClick={removeImage}
            className="mt-5 bg-red-50 hover:bg-red-100 text-red-600 font-semibold px-6 py-2.5 rounded-lg transition"
          >
            Remove Image
          </button>

        </div>
      )}

    </div>
  );
}

export default ImageUploader;
