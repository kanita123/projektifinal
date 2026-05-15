import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { logout } from "./authSlice";

// === Thunks ===
export const getCurrentProfile = createAsyncThunk(
  "profile/getCurrentProfile",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get("/api/profile/me");
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.msg || "Error fetching current user"
      );
    }
  }
);

export const createProfile = createAsyncThunk(
  "profile/create",
  async ({ formData, edit }, { rejectWithValue }) => {
    try {
      const res = await axios.post("/api/profile", formData);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.msg || "Error creating/updating profile"
      );
    }
  }
);

export const addExperience = createAsyncThunk(
  "profile/experience",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axios.put("/api/profile/experience", formData);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.msg || "Error adding experience"
      );
    }
  }
);

// ✅ SHTUAR KJO PJESË — për education
export const addEducation = createAsyncThunk(
  "profile/education",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axios.put("/api/profile/education", formData);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.msg || "Error adding education"
      );
    }
  }
);

export const getProfiles = createAsyncThunk(
  "profile/getProfiles",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get("/api/profile");
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.msg || "Error fetching profiles"
      );
    }
  }
);

export const getProfileById = createAsyncThunk(
  "profile/getProfileById",
  async (userId, { rejectWithValue }) => {
    try {
      const res = await axios.get(`/api/profile/user/${userId}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.msg || "Error fetching profile by ID"
      );
    }
  }
);

export const deleteExperience = createAsyncThunk(
  "profile/exp/delete",
  async (idExp, { rejectWithValue }) => {
    try {
      const res = await axios.delete(`/api/profile/experience/${idExp}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.msg || "Error deleting experience by ID"
      );
    }
  }
);

export const deleteProfile = createAsyncThunk(
  "profile/delete",
  async (_, { rejectWithValue, dispatch }) => {
    if (window.confirm("Are you sure you want to delete this Account?")) {
      try {
        const res = await axios.delete(`/api/profile`);
        dispatch(logout());
        return res.data;
      } catch (error) {
        return rejectWithValue(
          error?.response?.data?.msg || "Error deleting Profile"
        );
      }
    }
  }
);

// === Initial State ===
const initialState = {
  loading: false,
  profile: null,
  profiles: [],
  error: null,
};

// === Slice ===
const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    clearProfile: (state) => {
      state.profile = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // === getProfiles ===
      .addCase(getProfiles.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getProfiles.fulfilled, (state, action) => {
        state.loading = false;
        state.profiles = action.payload;
      })
      .addCase(getProfiles.rejected, (state, action) => {
        state.loading = false;
        state.profiles = [];
        state.error = action.payload;
      })

      // === getProfileById ===
      .addCase(getProfileById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getProfileById.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
      })
      .addCase(getProfileById.rejected, (state, action) => {
        state.loading = false;
        state.profile = null;
        state.error = action.payload;
      })

      // === getCurrentProfile ===
      .addCase(getCurrentProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCurrentProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
      })
      .addCase(getCurrentProfile.rejected, (state, action) => {
        state.loading = false;
        state.profile = null;
        state.error = action.payload;
      })

      // === createProfile ===
      .addCase(createProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
      })
      .addCase(createProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // === addExperience ===
      .addCase(addExperience.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addExperience.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
      })
      .addCase(addExperience.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //  n addEducation
      .addCase(addEducation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addEducation.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
      })
      .addCase(addEducation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // === delete Experience ===
      .addCase(deleteExperience.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteExperience.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
      })
      .addCase(deleteExperience.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = null;
      })
      .addCase(deleteProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearProfile } = profileSlice.actions;
export default profileSlice.reducer;
