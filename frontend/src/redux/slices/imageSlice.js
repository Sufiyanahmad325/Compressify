
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  targetSize: 100,
  customSize: "",
  loading: false,
  compressedUrl: null,
  downloadName: "",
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

    setLoading: (state, action) => {
      state.loading = action.payload;
    },

    setCompressedUrl: (state, action) => {
      state.compressedUrl = action.payload;
    },

    setDownloadName: (state, action) => {
      state.downloadName = action.payload;
    },
  },
});

export const {
  setTargetSize,
  setCustomSize,
  setLoading,
  setCompressedUrl,
  setDownloadName,
} = imageSlice.actions;

export default imageSlice.reducer;
