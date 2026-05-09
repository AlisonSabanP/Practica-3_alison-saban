import { useEffect, useState } from "react";
import type { Task } from "../../domain/task/task.type";
import { subscribeTasksRealtime } from "../../infrastructure/task/task.firestore";

export default function useTasksRealtime(studentId: string | undefined) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!studentId) {
      setTasks([]);
      setIsLoading(false);
      return;
    }

    const unsubscribe = subscribeTasksRealtime(studentId, (nextTasks) => {
      setTasks(nextTasks);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, [studentId]);

  return {
    tasks,
    isLoading,
  };
}
