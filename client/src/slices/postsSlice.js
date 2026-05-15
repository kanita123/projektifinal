import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const getPost = createAsyncThunk(
  "posts/getPost",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axios.get(`/api/posts/${id}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.msg || "Error fetching post"
      );
    }
  }
);

export const createPost = createAsyncThunk(
  "posts/createPost",
  async (postData, { rejectWithValue }) => {
    try {
      const res = await axios.post("/api/posts", postData);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.msg || "Error creating post"
      );
    }
  }
);

export const getPosts = createAsyncThunk(
  "posts/getPosts",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get("/api/posts");
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.msg || "Error fetching posts"
      );
    }
  }
);

// Add like to post
export const addLike = createAsyncThunk(
  "posts/addLike",
  async (postId, { rejectWithValue }) => {
    try {
      const res = await axios.put(`/api/posts/like/${postId}`);
      return { postId, likes: res.data };
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.msg || "Error liking post"
      );
    }
  }
);

// Remove like from post
export const removeLike = createAsyncThunk(
  "posts/removeLike",
  async (postId, { rejectWithValue }) => {
    try {
      const res = await axios.put(`/api/posts/unlike/${postId}`);
      return { postId, likes: res.data };
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.msg || "Error unliking post"
      );
    }
  }
);

// Delete post
export const deletePost = createAsyncThunk(
  "posts/deletePost",
  async (id, { rejectWithValue }) => {
    try {
      await axios.delete(`/api/posts/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.msg || "Error deleting post"
      );
    }
  }
);

// Add comment to post
export const addComment = createAsyncThunk(
  "posts/addComment",
  async ({ postId, formData }, { rejectWithValue }) => {
    const config = {
      headers: {
        "Content-Type": "application/json",
      },
    };

    try {
      const res = await axios.post(`/api/posts/comment/${postId}`, formData, config);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.msg || "Error adding comment"
      );
    }
  }
);

// Delete comment from post
export const deleteComment = createAsyncThunk(
  "posts/deleteComment",
  async ({ postId, commentId }, { rejectWithValue }) => {
    try {
      await axios.delete(`/api/posts/comment/${postId}/${commentId}`);
      return commentId;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.msg || "Error deleting comment"
      );
    }
  }
);


// === Initial State ===
const initialState = {
  loading: false,
  posts: [],
  error: null,
  post: {},
};

const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    clearPosts: (state) => {
      state.posts = [];
      state.post = {};
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // === createPost ===
      .addCase(createPost.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = [action.payload, ...state.posts];
      })
      .addCase(createPost.rejected, (state, action) => {
        state.loading = false;
        state.posts = [];
        state.error = action.payload;
      })

      // === getPost ===
      .addCase(getPost.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getPost.fulfilled, (state, action) => {
        state.loading = false;
        state.post = action.payload;
      })
      .addCase(getPost.rejected, (state, action) => {
        state.loading = false;
        state.post = {};
        state.error = action.payload;
      })
      // === getPosts ===
      .addCase(getPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = action.payload;
      })
      .addCase(getPosts.rejected, (state, action) => {
        state.loading = false;
        state.posts = [];
        state.error = action.payload;
      })

      // === addLike ===
      .addCase(addLike.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addLike.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = state.posts.map((post) =>
          post._id === action.payload.postId ? { ...post, likes: action.payload.likes } : post
        );
        // Also update single post if it matches
        if (state.post && state.post._id === action.payload.postId) {
          state.post.likes = action.payload.likes;
        }
      })
      .addCase(addLike.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // === removeLike ===
      .addCase(removeLike.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeLike.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = state.posts.map((post) =>
          post._id === action.payload.postId ? { ...post, likes: action.payload.likes } : post
        );
        // Also update single post if it matches
        if (state.post && state.post._id === action.payload.postId) {
          state.post.likes = action.payload.likes;
        }
      })
      .addCase(removeLike.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // === deletePost ===
      .addCase(deletePost.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deletePost.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = state.posts.filter((post) => post._id !== action.payload);
      })
      .addCase(deletePost.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // === addComment ===
      .addCase(addComment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addComment.fulfilled, (state, action) => {
        state.loading = false;
        state.post = { ...state.post, comments: action.payload };
      })
      .addCase(addComment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // === deleteComment ===
      .addCase(deleteComment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteComment.fulfilled, (state, action) => {
        state.loading = false;
        state.post = {
          ...state.post,
          comments: state.post.comments.filter(
            (comment) => comment._id !== action.payload
          ),
        };
      })
      .addCase(deleteComment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

  },
});

export const { clearPosts } = postsSlice.actions;
export default postsSlice.reducer;
