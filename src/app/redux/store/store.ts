import { configureStore } from "@reduxjs/toolkit";
import  loginReducer   from "../slice/loginSlice";


export let store=configureStore({
    reducer:{
      user:loginReducer  
    }
})
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;