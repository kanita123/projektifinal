import { configureStore } from "@reduxjs/toolkit";
import alertSlice from "./slices/alertSlice";
import authSlice from "./slices/authSlice";
import profileSlice from "./slices/profileSlice";
import postsSlice from "./slices/postsSlice";

const store = configureStore({
  reducer: {
    alert: alertSlice,
    auth: authSlice,
    profile: profileSlice,
    posts: postsSlice,
  },
  devtools: true,
});

export default store;
