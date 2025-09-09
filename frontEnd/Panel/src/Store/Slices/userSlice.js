import { createSlice } from "@reduxjs/toolkit";

let localUser = localStorage.getItem("user");
const localToken = localStorage.getItem("token");

const initialState = {
  user: {
    name: localUser?.name || "",
    userId: localUser?.userId || "",
    userRole: localUser?.userRole || "",
  },
  token: localToken || null,
};
const userSlice = createSlice({
  name: "userSlice",
  initialState,
  reducers: {
    clearUser: (state) => {
      state.user = { name: "", userId: "", userRole: "" };
      state.token = null;
      localStorage.removeItem("user");
      localStorage.removeItem("token");
    },
    updateUser: (state, action) => {
      (state.user = action.payload.user),
        (state.token = action.payload.token),
        localStorage.setItem("token", action.payload.token);
      localStorage.setItem("user", action.payload.user);
    },
  },
});

export const { clearUser, updateUser } = userSlice.actions;
export default userSlice.reducer;
