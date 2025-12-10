import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// =======================
//      Login Thunk
// =======================
export const login = createAsyncThunk(
  "users/login",
  async (userData, { rejectWithValue }) => {
    try {
      const { email, password } = userData;
      const response = await axios.post(
        `${process.env.REACT_APP_SERVER_URL}/login`,
        { email, password }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { msg: "Login failed" });
    }
  }
);

// =======================
//    Register Thunk
// =======================
export const registerUser = createAsyncThunk(
  "users/registerUser",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_SERVER_URL}/register`,
        userData
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { msg: "Registration failed" });
    }
  }
);

// =======================
//        Logout
//  (Client-side only)
// =======================
export const logout = createAsyncThunk(
  "users/logout",
  async () => {
    // لا حاجة لأي request إلى السيرفر
    return { msg: "Logged out successfully" };
  }
);

// =======================
//        Slice
// =======================
const userSlice = createSlice({
  name: "users",
  initialState: {
    user: null,
    msg: null,
    status: null,
    isLogin: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // ---------- Register ----------
      .addCase(registerUser.pending, (state) => {
        state.status = "pending";
        state.msg = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.status = "success";
        state.user = action.payload.user || null;
        state.msg = action.payload.msg || "Registered successfully";
        state.isLogin = true;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = "rejected";
        state.user = null;
        state.msg = action.payload?.msg || "Registration failed";
        state.isLogin = false;
      })

      // ---------- Login ----------
      .addCase(login.pending, (state) => {
        state.status = "pending";
        state.msg = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = "success";
        state.user = action.payload.user || null;
        state.msg = action.payload.msg || "Login successful";
        state.isLogin = true;
      })
      .addCase(login.rejected, (state, action) => {
        state.status = "rejected";
        state.user = null;
        state.msg = action.payload?.msg || "Login failed";
        state.isLogin = false;
      })

      // ---------- Logout ----------
      .addCase(logout.pending, (state) => {
        state.status = "pending";
        state.msg = null;
      })
      .addCase(logout.fulfilled, (state, action) => {
        state.status = "success";
        state.user = null;
        state.isLogin = false;
        state.msg = action.payload?.msg || "Logged out";
      })
      .addCase(logout.rejected, (state, action) => {
        state.status = "rejected";
        state.msg = action.payload?.msg || "Logout failed";
      });
  },
});

export default userSlice.reducer;
