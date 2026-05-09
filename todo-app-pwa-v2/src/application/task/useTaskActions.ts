import createTask from "./createTask";
import toggleTaskCompleted from "./toggleTaskCompleted";
import useTasksRealtime from "./useTasksRealtime";

export default function useTaskActions(studentId: string | undefined) {
  const { tasks, isLoading } = useTasksRealtime(studentId);

  const addTask = async (
    title: string,
    assignedto: string,
    assignedtoName: string
  ): Promise<void> => {
    await createTask(title, assignedto, assignedtoName);
  };

  const onComplete = async (
    id: string,
    completed: boolean
  ): Promise<void> => {
    await toggleTaskCompleted(id, completed);
  };

  return {
    tasks,
    isLoading,
    addTask,
    onComplete,
  };
}
