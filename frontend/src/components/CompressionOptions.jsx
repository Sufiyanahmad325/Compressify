
function CompressionOptions({
  targetSize,
  setTargetSize,
  customSize,
  setCustomSize,
}) {
  const sizes = [20, 50, 100, 200, 500];

  return (
    <div className="w-full space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-gray-800">
          Target Image Size
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          Select your preferred image size.
        </p>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
        {sizes.map((size) => (
          <button
            key={size}
            type="button"
            onClick={() => {
              setTargetSize(size);
              setCustomSize("");
            }}
            className={`rounded-xl border py-3 text-sm font-semibold transition ${
              targetSize === size && customSize === ""
                ? "border-purple-600 bg-purple-600 text-white shadow-md"
                : "border-gray-200 bg-white text-gray-700 hover:border-purple-400 hover:text-purple-600"
            }`}
          >
            {size} KB
          </button>
        ))}
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Custom Size (KB)
        </label>

        <input
          type="number"
          min="1"
          placeholder="Enter custom size"
          value={customSize}
          onChange={(e) => setCustomSize(e.target.value)}
          className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
        />
      </div>

      <p className="text-xs text-gray-500">
        Note: Actual compressed image size may vary depending on the image.
      </p>
    </div>
  );
}

export default CompressionOptions;
