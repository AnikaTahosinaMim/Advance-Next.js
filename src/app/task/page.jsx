import AddTask from "@/components/AddTask";
import Taskcard from "@/components/Taskcard";
import { CreatServerActions } from "@/lib/action";
import { getTask } from "@/lib/task";
import React from "react";

const TaskPages = async () => {
  const tasks = await getTask();
  return (
    <div>
      <AddTask CreatServerActions ={CreatServerActions}></AddTask>

      <h2>Task : {tasks.length}</h2>
      <div className="grid grid-cols-2 gap-6 p-4">
        {tasks.map((task) => (
          <Taskcard key={task.id} task={task}></Taskcard>
        ))}
      </div>
    </div>
  );
};

export default TaskPages;
