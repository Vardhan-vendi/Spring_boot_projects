import { useContext, useEffect, useState } from "react";
import { getAllUsers } from "../service/UserController";
import { AuthContext } from "../context/AuthProvider";
import { createTask } from "../service/TaskController";

const CreateTask = () => {
  const [users, setUsers] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const { userCredientials } = useContext(AuthContext);
  const [task, setTask] = useState({
    title: "",
    description: "",
    taskPriority: "",
    dueDate: "",
    assignedTo: "",
  });

  const getUsers = async () => {
    try {
      const data = await getAllUsers();
      console.log(data);
      setUsers(data);
    } catch (error) {
      console.error("Failed to fetch users:", error);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!task.title.trim()) {
      setErrorMessage("please enter the Title");
      return;
    }
    if (!task.description.trim()) {
      setErrorMessage("please enter the Description");
      return;
    }
    if (!task.taskPriority.trim()) {
      setErrorMessage("please choose the Priority");
      return;
    }
    if (!task.dueDate.trim()) {
      setErrorMessage("please choose the due Date");
      return;
    }
    if (!task.assignedTo) {
      setErrorMessage("please  Choose The User To Whom You Wanna Assign");
      return;
    }
    try {
      let res = await createTask(task, userCredientials.userId);
      setErrorMessage("");
      console.log(res);
      setTask({
        title: "",
        description: "",
        taskPriority: "",
        dueDate: "",
        assignedTo: "",
      });
    } catch (error) {
      setErrorMessage(
        err.response?.data?.message ||
          err.response?.data ||
          "Failed To Create the Task.",
      );
    }
    console.log("FORM DATA ", task);
  };

  const handleOnchange = (e) => {
    if (e.target.name === "assignedTo") {
      setTask({ ...task, [e.target.name]: Number(e.target.value) });
    } else {
      setTask({ ...task, [e.target.name]: e.target.value });
    }
  };

  return (
    <div className="flex flex-col justify-center items-center gap-1 h-full min-h-0 w-full">
      <h2 className="shrink-0 font-extrabold text-4xl bg-gradient-to-r from-green-400 via-purple-400 to-pink-400 text-transparent bg-clip-text tracking-wide [word-spacing:12px]">
        CREATE THE TASK
      </h2>

      <form
        className="grid grid-cols-2 grid-rows-4 p-10 gap-5 w-full flex-1 min-h-0 group "
        onSubmit={handleSubmit}
      >
        {/* Title */}
        <div className="  flex flex-col justify-center items-start gap-2">
          <label className="translate-y-2 opacity-60 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-700 ease-in-out">
            Enter The Title
          </label>

          <input
            type="text"
            name="title"
            value={task.title}
            onChange={handleOnchange}
            className="border-0 border-b-2 border-b-white w-[70%] bg-transparent outline-none"
          />
        </div>

        {/* Due Date */}
        <div className=" pl-10 flex flex-col justify-center items-start gap-2">
          <label className="translate-y-2 opacity-60 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-700 ease-in-out">
            Choose The Due Date
          </label>

          <input
            type="date"
            name="dueDate"
             value={task.dueDate}
            onChange={handleOnchange}
            className="border-0 border-b-2 border-b-white bg-black text-white cursor-pointer [&::-webkit-calendar-picker-indicator]:invert [&::-webkit-calendar-picker-indicator]:cursor-pointer"
          />
        </div>

        {/* Priority */}
        <div className=" flex flex-col justify-center items-start gap-2">
          <label className="translate-y-2 opacity-60 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-700 ease-in-out">
            Choose The Task Priority
          </label>

          <select
            name="taskPriority"
            onChange={handleOnchange}
             value={task.taskPriority}
            className="bg-black text-white outline-0 cursor-pointer"
          >
            <option value="LOW">LOW</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="HIGH">HIGH</option>
            <option value="URGENT">URGENT</option>
          </select>
        </div>

        {/* Assign User */}
        <div className="pl-10 flex flex-col justify-center items-start gap-2">
          <label className="translate-y-2 opacity-60 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-700 ease-in-out">
            Choose The User To Whom You Wanna Assign
          </label>

          <select
            name="assignedTo"
            onChange={handleOnchange}
             value={task.assignedTo}
            className="bg-black text-white outline-0 cursor-pointer"
          >
            {users.length > 0 ? (
              users.map((user) => (
                <option key={user.userId} value={user.userId}>
                  {`${user.userId} - ${user.fullName}`}
                </option>
              ))
            ) : (
              <option value="">NO USER FOUND</option>
            )}
          </select>
        </div>

        {/* Description */}
        <div className="col-span-2 row-start-3 flex flex-col justify-center items-start gap-2 min-h-0">
          <label className="translate-y-1 opacity-60 group-hover:opacity-100 group-hover:-translate-y-2 transition-all duration-700 ease-in-out">
            Description
          </label>

          <textarea
            name="description"
            onChange={handleOnchange}
             value={task.description}
            className="border-2 border-white outline-none w-full flex-1 min-h-0 h-2 rounded-xl p-3 resize-none"
          />
        </div>

        {/* Submit Button */}
        <div className="col-span-2 row-start-4 flex flex-col justify-center items-center">
          <button
            type="submit"
            onChange={handleOnchange}
            className="border-2 border-blue-200 px-6 py-2 rounded-lg hover:bg-blue-200 hover:text-black transition-all duration-300
            cursor-pointer
            "
          >
            CREATE TASK
          </button>
           {errorMessage && <p className="text-red-500">{errorMessage}</p>}
        </div>
       
      </form>
    </div>
  );
};

export default CreateTask;
