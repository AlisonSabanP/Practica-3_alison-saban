import TaskItem from "./TaskItem";
import type { Task } from "../../../domain/task/task.type"

type Props = {
  tasks: Task[];
  onComplete: (id: string, completed: boolean) => void;
}; 

export default function TaskList({ tasks, onComplete }: Props) {
  if (tasks.length === 0) {
    return (
      <p
        className="py-6 text-center"
        role="status"
        style={{ fontSize: '15px', color: '#6e6e73' }}
      >
        No hay tareas registradas.
      </p>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      {tasks.map((task) => (
        <div key={task.id} className="animate-in fade-in slide-in-from-left-4 duration-500">
          <TaskItem task={task} onComplete={onComplete} />
        </div>
      ))}
    </div>
  )
}
