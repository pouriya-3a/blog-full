import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: {
    name: "",
    userId: "",
    userRole: "",
  },
  token: null,
};
const userSlice = createSlice({
  name: "userSlice",
  initialState,
  reducers: {
    clearUser: (state) => {
      state.user = { name: "" , userId : "" , userRole : ""};
      state.token = null;
    },
    updateUser: (state , action) => {
     state.user = action.payload.user ,
     state.token = action.payload.token   
    }
  },
});

export const { clearUser , updateUser  } = userSlice.actions
export default userSlice.reducer