import { useState } from "react";
import StudentItem from "./StudentItem";
import { useDispatch, useSelector } from "react-redux";
import { addStudent } from "../features/studentSlice";
import Navbar from "./Navbar";
import { fetchStudent } from "../features/studentsAPIs";

const data = [
  {
    id: 1,
    name: "bashir",
    username: "drizzy",
    email: "@drizzy.com",
    course: "React",
  },
  {
    id: 2,
    name: "bashr",
    username: "drizy",
    email: "@drizy.com",
    course: "React",
  },
  {
    id: 3,
    name: "bashirr",
    username: "drizzey",
    email: "@drizzey.com",
    course: "React",
  },
  {
    id: 4,
    name: "bashire",
    username: "drizzye",
    email: "@drizzye.com",
    course: "React",
  },
  {
    id: 5,
    name: "bashirm",
    username: "drizzmy",
    email: "@drizzmy.com",
    course: "React",
  },
];

function StudentList() {
  const students = useSelector((state) => state.students.students);
  const dispatch = useDispatch();

  // const [students, setStudents] = useState(data);

  function loadStudents() {
    dispatch(fetchStudent());
  }
  console.log("Students:", students);

  return (
    <div className=" bg-blue-50">
      {students.length > 0 ? (
        <ul className="grid grid-cols-4 px-10 py-9 gap-3.5">
          {students.map((student) => (
            <StudentItem student={student} key={student.id} />
          ))}
        </ul>
      ) : (
        <div className="flex items-center justify-center mt-72">
          <button
            onClick={loadStudents}
            className="bg-blue-900 text-3xl font-bold text-blue-50 px-10 py-2 rounded-3xl  hover:bg-blue-200  hover:text-blue-600  transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-300
  focus:ring-offset-2"
          >
            Load students
          </button>
        </div>
      )}
    </div>
  );
}
export default StudentList;
