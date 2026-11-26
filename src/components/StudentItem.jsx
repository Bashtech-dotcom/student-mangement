import { useDispatch } from "react-redux";
// import { deleteStudent } from "../features/studentSlice";
import { removeStudent } from "../features/studentsAPIs";
import { useNavigate } from "react-router-dom";

function StudentItem({ student }) {
  const dispatch = useDispatch();
  const { id, name, username, website, email } = student;
  const navigate = useNavigate();

  function onDelete(id) {
    dispatch(removeStudent(id));
  }

  function handleEdit(id) {
    navigate(`/formadd/${id}`);
  }

  return (
    <div>
      <li className="flex flex-col gap-4 items-center justify-center mb-6  shadow-md px-3 py-6 rounded-2xl">
        <div>
          <p className="text-2xl font-medium text-blue-900">No{id}</p>
        </div>
        <div className="flex flex-col gap-1.5">
          <p>
            <span className="flex-xl font-medium text-blue-800"> Name: </span>
            <span className="flex-sm  uppercase text-blue-600">{name}</span>
          </p>
          <p>
            <span className="flex-xl font-medium  text-blue-800">
              Username:
            </span>
            <span className="flex-sm  uppercase  text-blue-600">
              {username}
            </span>
          </p>
          <p className="flex flex-col ">
            <span className="flex-lg font-medium  text-blue-800"> email: </span>
            <span className="flex-sm   text-blue-600 ">{email}</span>
          </p>

          <p>
            <span className="flex-lg font-medium  text-blue-800">Website:</span>
            <span className="flex-sm  uppercase  text-blue-600">{website}</span>
          </p>

          <div className="flex items-center  mt-2 text-xs justify-between">
            <button
              className="bg-blue-900 text-blue-50 px-2 py-1.5 rounded-3xl  hover:bg-blue-200  hover:text-blue-600  transition-colors duration-300"
              onClick={() => onDelete(id)}
            >
              Delete
            </button>
            <button
              className="bg-blue-900 font-medium text-blue-50 px-2 py-1.5 rounded-3xl  hover:bg-blue-200   hover:text-blue-600 transition-colors duration-300"
              onClick={() => handleEdit(id)}
            >
              Update
            </button>
          </div>
        </div>
      </li>
    </div>
  );
}

export default StudentItem;

<div>
  <button> Replace student</button>
  <button> Update student </button>
</div>;
