
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const compressImage = createAsyncThunk(
  "image/compressImage",
  async ({ image, targetSize }, { rejectWithValue }) => {
    try {
      const formData = new FormData();

      formData.append("image", image);
      formData.append("targetSize", targetSize);

      const response = await axios.post(
        "https://compressor-7ltk.onrender.com/api/compress",
        formData,
        {
          responseType: "blob",
        }
      );

      const compressedUrl = URL.createObjectURL(response.data);

      const baseName = image.name.split(".")[0];
      const downloadName = `compressed_${baseName}.webp`;

      return { compressedUrl, downloadName };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Image compression failed"
      );
    }
  }
);

const initialState = {
  targetSize: 100,
  customSize: "",
  loading: false,
  compressedUrl: null,
  downloadName: "",
  error: null,
};

const imageSlice = createSlice({
  name: "image",
  initialState,

  reducers: {
    setTargetSize: (state, action) => {
      state.targetSize = action.payload;
    },

    setCustomSize: (state, action) => {
      state.customSize = action.payload;
    },

    setCompressedUrl: (state, action) => {
      state.compressedUrl = action.payload;
    },

    setDownloadName: (state, action) => {
      state.downloadName = action.payload;
    },

    clearCompression: (state) => {
      state.compressedUrl = null;
      state.downloadName = "";
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(compressImage.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(compressImage.fulfilled, (state, action) => {
        state.loading = false;
        state.compressedUrl = action.payload.compressedUrl;
        state.downloadName = action.payload.downloadName;
      })
      .addCase(compressImage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      });
  },
});

export const {
  setTargetSize,
  setCustomSize,
  setCompressedUrl,
  setDownloadName,
  clearCompression,
} = imageSlice.actions;

export default imageSlice.reducer;
