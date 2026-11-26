import { useState } from "react";

function TodoPage() {
  // const [title, setTitle] = useState("");
  // const [discription, setDiscription] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    discription: "",
  });
  const [todos, setTodos] = useState({
    newArr: [],
    inProgress: [],
    completed: [],
  });
  const [error, setError] = useState("");
  // const [post, setpost] = useState([]);
  // const [completed, setCompleted] = useState([]);
  // const [progress, setProgress] = useState([]);

  const { newArr, inProgress, completed } = todos;

  function onChange(e) {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    setError({
      ...error,
      [name]: "",
    });
  }

  function validation() {
    const newError = {};
    if (formData.title.trim("") === "") {
      newError.title = "Title is required";
    }
    if (formData.discription.trim("") === "") {
      newError.discription = "Discription is required";
    }

    setError(newError);
    return Object.keys(newError).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const isValid = validation();

    const { title, discription } = formData;
    if (isValid) {
      const itemId = Math.random();
      const newPost = {
        title,
        discription,
        id: itemId,
      };
      // setpost((arr) => [...arr, newPost]);
      setTodos((todos) => ({
        ...todos,
        newArr: [...todos.newArr, newPost],
      }));
      setFormData({
        title: "",
        discription: "",
      });
    }
  }

  function toProgress(itemId) {
    const item = newArr.find((pst) => pst.id == itemId);

    if (item) {
      // setProgress((arr) => [...arr, item]);
      setTodos((todos) => ({
        ...todos,
        newArr: newArr.filter((pst) => pst.id !== itemId),
        inProgress: [...todos.inProgress, item],
      }));
      // setpost((post) => post.filter((pst) => pst.id !== itemId));
    }
  }

  function tocomplete(itemId) {
    const item = inProgress.find((pst) => pst.id === itemId);

    setTodos((todos) => ({
      ...todos,
      inProgress: inProgress.filter((pst) => pst.id !== itemId),
      completed: [...todos.completed, item],
    }));

    // setProgress((progress) => progress.filter((prgs) => prgs.ID !== ID));
  }

  function backToProgress(itemId) {
    const item = completed.find((pst) => pst.id === itemId);
    // console.log(item);

    setTodos((todos) => ({
      ...todos,
      completed: completed.filter((pst) => pst.id !== itemId),
      inProgress: [...todos.inProgress, item],
    }));
    // setCompleted((completed) => completed.filter((comp) => comp.Id !== Id));
  }

  function taskDone(itemId) {
    setTodos((todos) => ({
      ...todos,
      completed: completed.filter((comp) => comp.id !== itemId),
    }));
    // setCompleted((completed) => completed.filter((comp) => comp.Id !== Id));
  }

  return (
    <div className="p-8">
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col gap-2 relative">
          <label className="text-lg font-bold text-blue-800">Title</label>
          <input
            name="title"
            type="text"
            placeholder="title"
            value={formData.title}
            onChange={onChange}
            className="px-5 py-2 bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2 rounded-md text-blue-700 "
          />
          {error.title && (
            <p className="text-red-700 font-medium absolute top-0 right-0">
              {error.title}
            </p>
          )}
        </div>
        <div className="flex flex-col gap-2 relative mt-5">
          <label className="text-lg font-bold text-blue-800">Discription</label>
          <input
            name="discription"
            type="text"
            placeholder="discription"
            value={formData.discription}
            onChange={onChange}
            className="px-5 py-2 bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2 rounded-md text-blue-700 "
          />
          {error.discription && (
            <p className="text-red-700 font-medium absolute top-0 right-0">
              {error.discription}
            </p>
          )}
        </div>
        <div className="flex items-center justify-center">
          <button
            type="submit"
            className="px-3.5 py-1.5 bg-blue-700 text-blue-50 mt-2.5 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2  hover:bg-blue-400 "
          >
            Add Task
          </button>
        </div>
      </form>

      <div className="grid grid-cols-3 gap-4  mt-9">
        <div className="px-4 py-6 bg-blue-100">
          <p className="text-blue-800 text-lg font-bold text-center mb-5">
            Tasks
          </p>
          <ul>
            {newArr.map((pst, i) => (
              <List pst={pst} key={i} toProgress={toProgress} />
            ))}
          </ul>
        </div>
        <div className="bg-red-100 px-4 py-6">
          <p className="text-red-800 text-lg font-bold text-center mb-5">
            In Progress
          </p>
          <ul>
            {inProgress.map((pst, i) => (
              <Progress pst={pst} key={i} tocomplete={tocomplete} />
            ))}
          </ul>
        </div>
        <div className="bg-green-100 px-4 py-6">
          <p className="text-green-800 text-lg font-bold text-center mb-5">
            Completed
          </p>
          <ul>
            {completed.map((pst, i) => (
              <Completeddd
                pst={pst}
                key={i}
                backToProgress={backToProgress}
                taskDone={taskDone}
              />
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
export default TodoPage;

function List({ pst, toProgress }) {
  const { id, title, discription } = pst;
  return (
    <li className="mb-4 flex flex-col gap-1 justify-center">
      <p>
        <spa className="text-l font-medium text-blue-800">Title:</spa>{" "}
        <span className="text-sm font-medium text-blue-600">{title}</span>
      </p>
      <p>
        <spa className="text-l font-medium text-blue-800">Discription:</spa>{" "}
        <span className="text-sm font-medium text-blue-600">{discription}</span>
      </p>

      <button
        onClick={() => toProgress(id)}
        className="px-3.5 py-1.5 bg-blue-700 text-blue-50 mt-2.5 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2  hover:bg-blue-400 "
      >
        Add to progress
      </button>
    </li>
  );
}
function Progress({ pst, tocomplete }) {
  const { id, title, discription } = pst;
  return (
    <li className="mb-4 flex flex-col gap-1 justify-center">
      <p>
        <spa className="text-l font-medium text-red-800">Title:</spa>{" "}
        <span className="text-sm font-medium text-red-600">{title}</span>
      </p>
      <p>
        <spa className="text-l font-medium text-red-800">Discription:</spa>{" "}
        <span className="text-sm font-medium text-red-600">{discription}</span>
      </p>
      <button
        onClick={() => tocomplete(id)}
        className="px-3.5 py-1.5 bg-green-700 text-red-50 mt-2.5 rounded-md focus:outline-none focus:ring-2 focus:ring-green-300 focus:ring-offset-2  hover:bg-green-400"
      >
        Add to complete
      </button>
    </li>
  );
}
function Completeddd({ pst, backToProgress, taskDone }) {
  const { id, title, discription } = pst;
  return (
    <li className="mb-4 flex flex-col gap-1 justify-center">
      <p>
        <spa className="text-l font-medium text-green-800">Title:</spa>
        <span className="text-sm font-medium text-green-600">{title}</span>
      </p>
      <p>
        <spa className="text-l font-medium text-green-800">Discription:</spa>
        <span className="text-sm font-medium text-green-600">
          {discription}
        </span>
      </p>
      <div className="flex items-center justify-between">
        <button
          onClick={() => backToProgress(id)}
          className="px-3.5 py-1.5 bg-red-700 text-red-50 mt-2.5 rounded-md focus:outline-none focus:ring-2 focus:ring-red-300 focus:ring-offset-2  hover:bg-red-400 "
        >
          Back to progress
        </button>
        <button
          onClick={() => taskDone(id)}
          className="px-3.5 py-1.5 bg-green-700 text-red-50 mt-2.5 rounded-md focus:outline-none focus:ring-2 focus:ring-green-300 focus:ring-offset-2  hover:bg-green-400 "
        >
          Task done
        </button>
      </div>
    </li>
  );
}
