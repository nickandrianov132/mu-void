import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    accessToken: localStorage.getItem('token'), 
    isMobileAuthOpen: false,
}
const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setToken: (state, action) => {
            localStorage.setItem('token', action.payload)
            state.accessToken = action.payload
        },

        logout: (state, action) => {
            localStorage.removeItem('token')
            state.accessToken = null;
        },
        toggleMobileAuth: (state) => {
            state.isMobileAuthOpen = !state.isMobileAuthOpen;
        },
        closeMobileAuth: (state) => {
            state.isMobileAuthOpen = false;
        },
    },
});

export const { setToken, logout, toggleMobileAuth, closeMobileAuth } = authSlice.actions;
export default authSlice.reducer;