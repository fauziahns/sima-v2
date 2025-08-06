
import { LoginTypes } from "@/types copy/login";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface AuthState {
  user?: LoginTypes;
  isAuthenticated: boolean;
  isLoading: boolean; 
}

const initialState: AuthState = {
  user: undefined,
  isAuthenticated: false,
  isLoading: true, 
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuthState: (state, action: PayloadAction<{ user?: LoginTypes; isAuthenticated: boolean }>) => {
      state.user = action.payload.user;
      state.isAuthenticated = action.payload.isAuthenticated;
      state.isLoading = false; 
    },
    login: (state, action: PayloadAction<LoginTypes>) => {
      console.log("Login Action Payload:", action.payload);
      
      state.user = action.payload;
      state.isAuthenticated = true;
      state.isLoading = false;
      
      // if (action.payload.token) {
      //   localStorage.setItem("token", action.payload.token); // Simpan token
      // } else {
      //   console.warn("No token received from API!");
      // }
    
      localStorage.setItem("user", JSON.stringify(action.payload));
    },
      
    
    logout: (state) => {
      state.user = undefined;
      state.isAuthenticated = false;
      state.isLoading = false;
      localStorage.removeItem("user");
      // localStorage.removeItem("token"); // Hapus token juga
    },    
  },
});

export const { setAuthState, login, logout } = authSlice.actions;
export default authSlice.reducer;
