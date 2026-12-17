import { configureStore } from "@reduxjs/toolkit";
import imageReducer from "./slices/imageSlice";
import pdfReducer from "./slices/pdfSlice";

export const store = configureStore({
  reducer: {
    image: imageReducer,
    pdf: pdfReducer,
  },
});