import { createSlice } from "@reduxjs/toolkit";

const studentSlice = createSlice({
    name: "students",
    initialState: {
        students: [],
        error: null,
        status: "idle"
    },
    reducers: {

    },
    extraReducers: (builder) => {
        

    }
})

export default studentSlice.reducer;