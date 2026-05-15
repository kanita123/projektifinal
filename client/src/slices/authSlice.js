import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import setAuthToken from "../utils/setAuthToken";

export const loadUser = createAsyncThunk(
  "api/loadUser",
  async (_, thunkAPI) => {
    if (localStorage.token) {
      setAuthToken(localStorage.token);
    }
    try {
      const res = await axios.get("/api/auth");
      return res.data;
    } catch (error) {
      // If token is invalid (user doesn't exist), clear it
      localStorage.removeItem("token");
      setAuthToken(null);
      return thunkAPI.rejectWithValue(error.response?.data?.msg || "Invalid token");
    }
  }
);

export const registerUser = createAsyncThunk(
  "api/registerUser",
  async (formData, thunkAPI) => {
    try {
      const res = await axios.post("/api/users", formData);
      localStorage.setItem("token", res.data.token);
      setAuthToken(res.data.token);
      
      // Load user data after successful registration
      const userRes = await axios.get("/api/auth");
      return { token: res.data.token, user: userRes.data };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data.msg);
    }
  }
);

export const loginUser = createAsyncThunk(
  "api/loginUser",
  async (formData, thunkAPI) => {
    try {
      const res = await axios.post("/api/auth", formData);

      localStorage.setItem("token", res.data.token);
      setAuthToken(res.data.token);
      
      // Load user data after successful login
      const userRes = await axios.get("/api/auth");
      return { token: res.data.token, user: userRes.data };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data.msg);
    }
  }
);

const initialState = {
  token: localStorage.getItem("token"),
  isAuthenticated: !!localStorage.getItem("token"),
  loading: true,
  logout: null,
  user: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      localStorage.removeItem("token");
      setAuthToken(null);
      state.token = null;
      state.user = null;
      state.isAuthenticated = false;
    },
  },
  extraReducers: (builder) => {
    //register
    builder.addCase(registerUser.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(registerUser.fulfilled, (state, action) => {
      state.token = action?.payload?.token;
      state.user = action?.payload?.user;
      state.isAuthenticated = true;
      state.loading = false;
    });
    builder.addCase(registerUser.rejected, (state, action) => {
      state.token = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.logout = true;
    });
    //Login
    builder.addCase(loginUser.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(loginUser.fulfilled, (state, action) => {
      state.token = action?.payload?.token;
      state.user = action?.payload?.user;
      state.isAuthenticated = true;
      state.loading = false;
    });
    builder.addCase(loginUser.rejected, (state, action) => {
      localStorage.removeItem("token");
      state.token = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.logout = true;
    });
    //load User
    builder.addCase(loadUser.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(loadUser.fulfilled, (state, action) => {
      state.isAuthenticated = true;
      state.loading = false;
      state.user = action?.payload;
    });
    builder.addCase(loadUser.rejected, (state, action) => {
      localStorage.removeItem("token");
      state.token = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.logout = true;
    });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
