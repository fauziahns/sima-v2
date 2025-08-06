import { configureStore } from '@reduxjs/toolkit'
import {setAuthState} from '@/slices/auth-slices'
import authReducer from '@/slices/auth-slices'

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});

const checkAuthState = () => {
  try {
    const userData = localStorage.getItem("user");

    if (!userData) {
      console.warn("No user data found in localStorage.");
      store.dispatch(setAuthState({ user: undefined, isAuthenticated: false }));
      return;
    }

    const parsedUser = JSON.parse(userData);

    store.dispatch(
      setAuthState({
        user: parsedUser,
        isAuthenticated: Boolean(parsedUser),
      })
    );
  } catch (error) {
    console.error("Error parsing user data:", error);
    localStorage.removeItem("user"); 
    store.dispatch(setAuthState({ user: undefined, isAuthenticated: false }));
  }
};

checkAuthState();

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
