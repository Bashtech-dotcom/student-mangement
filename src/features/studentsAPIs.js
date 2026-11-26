import { createAsyncThunk } from "@reduxjs/toolkit";
export const fetchStudent = createAsyncThunk(
  "students/fetchStudent",
  async function () {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!res.ok) throw new Error("task failed to fetch");
    const data = await res.json();

    return data;
  },
);

export const plusStudent = createAsyncThunk(
  "students/plusStudent",
  async function (newstudent) {
    const res = await fetch("https://jsonplaceholder.typicode.com/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newstudent),
    });
    const data = await res.json();
    return data;
  },
);

export const replaceStudent = createAsyncThunk(
  "students/replaceStudent",
  async function ({ id, formData }) {
    const res = await fetch(
      `https://jsonplaceholder.typicode.com/users/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      },
    );
    const data = await res.json();
    return data;
  },
);

export const removeStudent = createAsyncThunk(
  "students/removeStudent",
  async function (id) {
    const res = await fetch(
      `https://jsonplaceholder.typicode.com/users/${id}`,
      {
        method: "DELETE",
      },
    );
    if (!res.ok) throw new Error("Something went wrong");
    return id;
  },
);

// async function updateStudent() {
//   const res = await fetch("https://jsonplaceholder.typicode.com/users/3", {
//     method: "PATCH",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({
//       name: "Sebikaaka ddddddddddddddddddd",
//     }),
//   });
//   const data = await res.json();
//   console.log(data);

//   setPosts((posts) =>
//     posts.map((post) =>
//       post.id === data.id ? { ...post, name: data.name } : post,
//     ),
//   );
// }

/*const studentSlice = createSlice({
  name: "students",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder

      // READ
      .addCase(fetchStudents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.loading = false;
        state.students = action.payload;
      })

      .addCase(fetchStudents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // CREATE
      .addCase(addStudent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(addStudent.fulfilled, (state, action) => {
        state.loading = false;
        state.students.push(action.payload);
      })

      .addCase(addStudent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // UPDATE
      .addCase(updateStudent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(updateStudent.fulfilled, (state, action) => {
        state.loading = false;

        const updatedStudent = action.payload;

        state.students = state.students.map((student) =>
          student.id === updatedStudent.id
            ? updatedStudent
            : student
        );
      })

      .addCase(updateStudent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // DELETE
      .addCase(deleteStudent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(deleteStudent.fulfilled, (state, action) => {
        state.loading = false;

        state.students = state.students.filter(
          (student) => student.id !== action.payload
        );
      })

      .addCase(deleteStudent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default studentSlice.reducer;
*/
