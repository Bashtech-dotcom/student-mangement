import { NavLink } from "react-router-dom";

function NavHomebar() {
  return (
    <nav className="flex px-6 py-4 bg-blue-900 text-blue-50 items-center justify-between">
      <NavLink
        to="/"
        className="px-4 py-2 bg-blue-50 text-blue-700 text-sm font-bold
  rounded-3xl hover:bg-blue-200 transition-colors duration-300
  focus:outline-none focus:ring focus:ring-blue-300
  focus:ring-offset-2"
      >
        Home
      </NavLink>

      <div className="flex gap-6">
        <NavLink
          to="formadd"
          className="px-4 py-2 bg-blue-50 text-blue-700 text-sm font-bold
  rounded-3xl hover:bg-blue-200 transition-colors duration-300
  focus:outline-none focus:ring-2 focus:ring-blue-200
  focus:ring-offset-2 "
        >
          Form
        </NavLink>
        <NavLink
          to="/students"
          className="px-4 py-2 bg-blue-50 text-blue-700 text-sm font-bold
  rounded-3xl hover:bg-blue-200 transition-colors duration-300
  focus:outline-none focus:ring focus:ring-blue-300
  focus:ring-offset-2"
        >
          Data
        </NavLink>
        <NavLink
          to="todo"
          className="px-4 py-2 bg-blue-50 text-blue-700 text-sm font-bold
  rounded-3xl hover:bg-blue-200 transition-colors duration-300
  focus:outline-none focus:ring focus:ring-blue-300
  focus:ring-offset-2"
        >
          to do
        </NavLink>
      </div>
    </nav>
  );
}

export default NavHomebar;
