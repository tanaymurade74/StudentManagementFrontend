import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios, { create } from "axios";

export const fetchStudents = createAsyncThunk("fetchStudents", async () => {
  // console.log("Calling get")
  // console.log(`URL: ${import.meta.env.VITE_API_URL}`)
  const response = await axios.get(`${import.meta.env.VITE_API_URL}/students`);
  // console.log("Response", response);
  const data = response.data;
  return data;
});

export const postStudents = createAsyncThunk(
  "postStudents",
  async (payload) => {
    const response = await axios.post(
      `${import.meta.env.VITE_API_URL}/students`,
      payload,
    );
    console.log("Post Response", response);
    return response.data;
  },
);

export const deleteStudent = createAsyncThunk(
  "deleteStudents",
  async (payload) => {
    const response = await axios.delete(
      `${import.meta.env.VITE_API_URL}/students/${payload}`,
    );
    return response;
  },
);

export const updateStudentAsync = createAsyncThunk(
  "updateStudent",
  async (payload) => {
    const { id, ...data } = payload;
    const response = await axios.post(
      `${import.meta.env.VITE_API_URL}/students/${id}`,
      data,
    );
    return response.data;
  },
);

const studentSlice = createSlice({
  name: "students",
  initialState: {
    students: [],
    error: null,
    status: "idle",
    postError: null,
    postStatus: "idle",
    filter: "All",
    sortBy: "name",
    schoolStats: {
      totalStudents: 0,
      averageAttendance: 0,
      averageMarks: 0,
    },
    topStudent: null,
  },
  reducers: {
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    updateSchoolStats: (state, action) => {
      state.schoolStats = action.payload;
    },
    setTopStudent: (state, action) => {
      state.topStudent = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchStudents.pending, (state) => {
      state.status = "loading";
    });
    builder.addCase(fetchStudents.fulfilled, (state, action) => {
      // console.log("Action", action)
      ((state.status = "success"), (state.students = action.payload));
      // console.log("Students", state.students)
    });
    builder.addCase(fetchStudents.rejected, (state, action) => {
      state.status = "failure";
      state.error = action.error.message;
    });

    builder.addCase(postStudents.pending, (state) => {
      state.postStatus = "loading";
    });
    builder.addCase(postStudents.fulfilled, (state, action) => {
        console.log("payload:", action.payload )
      state.students.push(action.payload);
    });
    builder.addCase(postStudents.rejected, (state, action) => {
      state.error = action.error.message;
      state.status = "failure";
    });

    builder.addCase(deleteStudent.fulfilled, (state, action) => {
      state.students = state.students.filter(
        (stud) => stud._id != action.payload,
      );
    });

    builder.addCase(updateStudentAsync.fulfilled, (state, action) => {
      const index = state.students.findIndex(
        (s) => s._id === action.payload._id,
      );
      if (index !== -1) {
        state.students[index] = action.payload;
      }
    });
  },
});
export const {
  setFilter,
  setSortBy,
  updateSchoolStats,
  setTopStudent,
  handleDelete,
} = studentSlice.actions;

export default studentSlice.reducer;
