import { configureStore } from "@reduxjs/toolkit";
import quizReducer from "./quizeslice";

export const store = configureStore({
  reducer: {
    quiz: quizReducer,
  },
});