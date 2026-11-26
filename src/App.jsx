import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homepage from "./components/Homepage";
import StudentList from "./components/StudentList";

import AppLayout from "./components/AppLayout";
import TodoPage from "./components/todos/Index";
import AddStudent from "./components/AddStudent";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route element={<AppLayout />}>
          <Route path="students" element={<StudentList />} />
          <Route path="formadd" element={<AddStudent />} />
          <Route path="formadd/:id" element={<AddStudent />} />

          <Route path="todo" element={<TodoPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

// <div>
//   <StudentList />
// </div>
