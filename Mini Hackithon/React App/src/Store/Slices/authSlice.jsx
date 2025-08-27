import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { auth, db } from "../../Config/FirebaseDatabase";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";

// ------------------ Signup Thunk ------------------
export const signupUser = createAsyncThunk(
  "auth/signupUser",
  async ({ name, email, password }, { rejectWithValue }) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);

      const id = userCredential.user.uid;
      const userObj = { id, name, email };

      // Save user in Firestore
      await setDoc(doc(db, "users", id), userObj);

      // Save in localStorage
      localStorage.setItem("user", JSON.stringify(userObj));

      return userObj;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// ------------------ Login Thunk ------------------
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const id = userCredential.user.uid;

      const userRef = doc(db, "users", id);
      const getData = await getDoc(userRef);

      if (!getData.exists()) {
        throw new Error("User not found, please signup first!");
      }

      const userObj = { id, ...getData.data() };

      // Save in localStorage
      localStorage.setItem("user", JSON.stringify(userObj));

      return userObj;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// ------------------ Logout Thunk ------------------
export const logoutUser = createAsyncThunk("auth/logoutUser", async () => {
  await signOut(auth);
  localStorage.removeItem("user");
  return null;
});

// ------------------ Slice ------------------
const storedUser = localStorage.getItem("user")
  ? JSON.parse(localStorage.getItem("user"))
  : null;

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: storedUser,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    // Signup
    builder.addCase(signupUser.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(signupUser.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload;
    });
    builder.addCase(signupUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    // Login
    builder.addCase(loginUser.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(loginUser.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload;
    });
    builder.addCase(loginUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    // Logout
    builder.addCase(logoutUser.fulfilled, (state) => {
      state.user = null;
      state.loading = false;
      state.error = null;
    });
  },
});

export default authSlice.reducer;
