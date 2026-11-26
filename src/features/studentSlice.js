import { createSlice } from "@reduxjs/toolkit";
import {
  fetchStudent,
  plusStudent,
  removeStudent,
  replaceStudent,
} from "./studentsAPIs";

const initialState = {
  students: [],
  loading: false,
  error: "",
};

const studentsSlice = createSlice({
  name: "student",
  initialState,
  reducers: {
    addStudent(state, action) {
      state.students.push(action.payload);
    },
    deleteStudent(state, action) {
      state.students = state.students.filter(
        (student) => student.id !== action.payload,
      );
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStudent.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchStudent.fulfilled, (state, action) => {
        state.loading = false;
        state.students = action.payload;
      })
      .addCase(fetchStudent.rejected, (state) => {
        state.loading = false;
        state.error = "Something went wrong";
      })
      .addCase(plusStudent.pending, (state) => {
        state.loading = true;
      })
      .addCase(plusStudent.fulfilled, (state, action) => {
        state.loading = false;

        state.students.push(action.payload);
      })
      .addCase(plusStudent.rejected, (state) => {
        state.loading = false;
        state.error = "Student failed to add";
      })
      .addCase(removeStudent.pending, (state) => {
        state.loading = true;
      })
      .addCase(removeStudent.fulfilled, (state, action) => {
        state.loading = false;
        state.students = state.students.filter(
          (student) => student.id !== action.payload,
        );
      })
      .addCase(removeStudent.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to delete";
      })
      .addCase(replaceStudent.fulfilled, (state, action) => {
        state.loading = false;

        state.students = state.students.map((student) =>
          student.id === action.payload.id ? action.payload : student,
        );
      });
  },
});

export const { addStudent, deleteStudent } = studentsSlice.actions;
export default studentsSlice.reducer;
