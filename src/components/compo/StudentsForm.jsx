import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { plusStudent, replaceStudent } from "../../features/studentsAPIs";
import { useParams } from "react-router-dom";

function StudentForm() {
  const [errors, setErrors] = useState({});
  const students = useSelector((state) => state.students.students);
  const dispatch = useDispatch();

  const { id } = useParams();

  const student = students.find((student) => student.id === Number(id));

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    website: "",
    email: "",
  });

  useEffect(() => {
    if (student) {
      setFormData({
        name: student.name,
        username: student.username,
        website: student.website,
        email: student.email,
      });
    }
  }, [student]);

  function onchange(e) {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    setErrors({
      ...errors,
      [name]: "",
    });
  }

  function validation() {
    const newErrors = {};
    if (formData.name.trim() === "") {
      newErrors.name = "Name is required";
    }
    if (formData.username.trim() === "") {
      newErrors.username = "Username is required";
    }
    if (formData.website.trim() === "") {
      newErrors.website = "Website is required";
    }
    if (formData.email.trim() === "") {
      newErrors.email = "Email is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const isValid = validation();

    // const { name, username, website, email } = formData;
    if (isValid) {
      if (id) {
        dispatch(replaceStudent({ id, formData }));
      } else {
        dispatch(plusStudent(formData));
      }
    }
    setFormData({
      name: "",
      username: "",
      website: "",
      email: "",
    });
  }
  return (
    <div>
      <form onSubmit={handleSubmit} className="bg-blue-50 p-9">
        <p className="text-center text-3xl text-blue-900 font-bold">
          Register new students
        </p>
        <div
          className="flex flex-col gap-5
        "
        >
          <div className="flex flex-col gap-1.5 relative">
            <label className="text-blue-900 font-medium text-lg">Name</label>
            <input
              name="name"
              type="text"
              value={formData.name}
              placeholder="Name....."
              onChange={onchange}
              className="text-blue-600 shadow-[1px_3px_3px_#9e9e9e] p-3 bg-[#e2e0e0] focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2 rounded-md"
            />
            {errors.name && (
              <p className="text-red-500 py-1 px-2 absolute  top-0 right-0">
                {errors.name}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1 relative">
            <label className="text-blue-900 font-medium text-lg">
              Username
            </label>
            <input
              name="username"
              type="text"
              value={formData.username}
              placeholder="Username....."
              onChange={onchange}
              className="text-blue-600 shadow-[1px_3px_3px_#9e9e9e] p-3 bg-[#e2e0e0] focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2 rounded-md"
            />
            {errors.username && (
              <p className="text-red-500 py-1 px-2 absolute  top-0 right-0">
                {errors.username}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-1 relative">
            <label className="text-blue-900 font-medium text-lg">Website</label>
            <input
              name="website"
              type="text"
              value={formData.website}
              placeholder="Website....."
              onChange={onchange}
              className="text-blue-600 shadow-[1px_3px_3px_#9e9e9e] p-3 bg-[#e2e0e0] focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2 rounded-md"
            />
            {errors.website && (
              <p className="text-red-500 py-1 px-2 absolute  top-0 right-0">
                {errors.website}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-1 relative">
            <label className="text-blue-900 font-medium text-lg">Email</label>

            <input
              name="email"
              type="text"
              value={formData.email}
              placeholder="Email....."
              onChange={onchange}
              className="text-blue-600 shadow-[1px_3px_3px_#9e9e9e] p-3 bg-[#e2e0e0] focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2 rounded-md"
            />
            {errors.email && (
              <p className="text-red-500 py-1 px-2 min-h-2.5 absolute top-0 right-0">
                {errors.email}
              </p>
            )}
          </div>
          {/* <div className=" flex flex-col gap-1 relative">
            <label className="text-blue-900 font-medium text-lg">Id</label>

            <input
              name="id"
              type="text"
              value={formData.id}
              placeholder="Id....."
              onChange={onchange}
              className="text-blue-600 shadow-[1px_3px_3px_#9e9e9e] p-3 bg-[#e2e0e0] focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2 rounded-md"
            />
            {errors.id && (
              <p className="text-red-500 py-1 px-2 absolute  top-0 right-0">
                {errors.id}
              </p>
            )}
          </div> */}
        </div>
        <button
          type="submit"
          className=" text-center mt-6 bg-blue-900 text-blue-50 px-6 py-3 rounded-3xl  hover:bg-blue-200  hover:text-blue-600  transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2"
        >
          Add student
        </button>
      </form>
    </div>
  );
}

export default StudentForm;

{
  /* <div className="relative mb-6">
  <input
    name="name"
    value={formData.name}
    onChange={onChange}
    className="border p-3 rounded-md w-full"
  />

  {errors.name && (
    <p className="absolute top-full left-0 text-red-500 text-sm">
      {errors.name}
    </p>
  )}
</div> */
}
/*
src/
 ├── components/
 │    └── StudentForm.jsx
 │
 ├── pages/
 │    ├── AddStudent.jsx
 │    └── EditStudent.jsx
 │
 └── features/
      └── students/
           └── studentsSlice.js
           */
