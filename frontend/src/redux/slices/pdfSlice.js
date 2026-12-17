import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const PDF_API_URL = "https://compressify-1-z3um.onrender.com/api/pdf/compress/";

export const compressPdf = createAsyncThunk(
  "pdf/compressPdf",
  async (pdf, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append("pdf", pdf);

      const response = await axios.post(PDF_API_URL, formData, {
        responseType: "blob",
      });

      const compressedUrl = URL.createObjectURL(
        new Blob([response.data], { type: "application/pdf" })
      );
      const downloadName = `compressed_${pdf.name}`;

      return { compressedUrl, downloadName };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "PDF compression failed"
      );
    }
  }
);

const initialState = {
  loading: false,
  compressedUrl: null,
  downloadName: "",
  error: null,
};

const pdfSlice = createSlice({
  name: "pdf",
  initialState,
  reducers: {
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
      .addCase(compressPdf.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(compressPdf.fulfilled, (state, action) => {
        state.loading = false;
        state.compressedUrl = action.payload.compressedUrl;
        state.downloadName = action.payload.downloadName;
      })
      .addCase(compressPdf.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      });
  },
});

export const {
  setCompressedUrl,
  setDownloadName,
  clearCompression,
} = pdfSlice.actions;

export default pdfSlice.reducer;
