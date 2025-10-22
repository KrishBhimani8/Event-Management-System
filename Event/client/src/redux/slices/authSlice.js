import { createSlice } from "@reduxjs/toolkit";

// Get user from localStorage (optional for persistence)
const userInfoFromStorage = localStorage.getItem("userInfo")
    ? JSON.parse(localStorage.getItem("userInfo"))
    : null;

const initialState = {
    user: userInfoFromStorage,
  isSidebarOpen: false, // optional UI state
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
    setCredentials: (state, action) => {
        state.user = action.payload;
        localStorage.setItem("userInfo", JSON.stringify(action.payload));
    },
    logout: (state) => {
        state.user = null;
        localStorage.removeItem("userInfo");
    },
    toggleSidebar: (state) => {
        state.isSidebarOpen = !state.isSidebarOpen;
    },
    },
});
                                                                                
// Export actions
export const { setCredentials, logout, toggleSidebar } = authSlice.actions;

// Export reducer
export default authSlice.reducer;
