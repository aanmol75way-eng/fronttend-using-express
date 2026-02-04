import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import Cookies from "js-cookie";

interface LoginObj {
  userName: string | null;
  userEmail: string | null;
  token: string | null;
}

const initialState: LoginObj = {
  userName: null,
  userEmail: null,
  token: null,
};

export let loginSlice = createSlice({
  name: "login",
  initialState,
  reducers: {
    setLogin: (state, action: PayloadAction<LoginObj>) => {
      state.userName = action.payload.userName;
      state.userEmail = action.payload.userEmail;
      state.token = action.payload.token;
      console.log(action.payload.userName)
      Cookies.set("userName", action.payload.userName ?? "");
      Cookies.set("userEmail", action.payload.userEmail ?? "");
      Cookies.set("token", action.payload.token ?? "", {
        expires: 7,
        sameSite: "strict",
      });
    },

    logout: (state) => {
      state.userName = null;
      state.userEmail = null;
      state.token = null;
      Cookies.remove("userName");
      Cookies.remove("userEmail");
      Cookies.remove("token");
    },
  },
});

export const { setLogin, logout } = loginSlice.actions;
export default loginSlice.reducer;
