import { configureStore } from "@reduxjs/toolkit";
import studentSlice from "./StudentSlice"
const store = configureStore({
    reducers: {
        students: studentSlice.reducer
    }
})