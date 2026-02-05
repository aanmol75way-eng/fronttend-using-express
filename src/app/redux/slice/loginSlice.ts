import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import Cookies from "js-cookie";


export interface LoginObj {
  userName: string | null;
  userEmail: string | null;
  token: string | null;
}


const getUserFromCookies = (): LoginObj => {
  try {
    const userCookie = Cookies.get("user");

    if (!userCookie) {
      return {
        userName: null,
        userEmail: null,
        token: null,
      };
    }

    const parsedUser = JSON.parse(userCookie);

    return {
      userName: parsedUser.userName ?? null,
      userEmail: parsedUser.userEmail ?? null,
      token: parsedUser.token ?? null,
    };
  } catch (error) {
    console.error("Failed to parse user cookie", error);
    return {
      userName: null,
      userEmail: null,
      token: null,
    };
  }
};


const initialState: LoginObj = getUserFromCookies();


export const loginSlice = createSlice({
  name: "login",
  initialState,
  reducers: {
    setLogin: (state, action: PayloadAction<LoginObj>) => {
      state.userName = action.payload.userName;
      state.userEmail = action.payload.userEmail;
      state.token = action.payload.token;

      Cookies.set(
        "user",
        JSON.stringify(action.payload),
        {
          expires: 7,
          secure: true,
          sameSite: "strict",
        }
      );
    },

    logout: (state) => {
      state.userName = null;
      state.userEmail = null;
      state.token = null;

      Cookies.remove("user");
    },
  },
});

/* ============ EXPORTS ============ */

export const { setLogin, logout } = loginSlice.actions;
export default loginSlice.reducer;
