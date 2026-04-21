import taskdata from "../data/data.json";
const tasks = taskdata.tasks
export const getTask = () => {
  return tasks;
};
