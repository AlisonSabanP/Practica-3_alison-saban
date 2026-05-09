import type { Task } from "../../../domain/task/task.type"

type Props = {
  task: Task;
  onComplete: (id: string, completed: boolean) => void;
};

export default function TaskItem({ task, onComplete }: Props) {
  return (
    <div
      className={`group card bg-base-100 rounded-2xl transition-all duration-300 border border-base-content/5 hover:shadow-md hover:shadow-primary/5 hover:border-primary/20
        ${task.completed ? 'opacity-70 grayscale-[0.3]' : ''}`}
    >
      <div className="card-body p-4 flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <div className="flex-shrink-0">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => !task.completed && onComplete(task.id, task.completed)}
              className="checkbox checkbox-primary checkbox-md rounded-lg transition-all"
              disabled={task.completed}
            />
          </div>
          
          <div className="flex flex-col min-w-0">
            <h3
              className={`text-base font-bold truncate transition-all duration-300
                ${task.completed ? 'line-through text-base-content/40' : 'text-base-content'}`}
            >
              {task.title}
            </h3>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="badge badge-ghost badge-xs p-1 opacity-50 uppercase font-bold tracking-tighter text-[10px]">Asignado a</span>
              <span className="text-xs font-bold text-primary/60 truncate">
                {task.assignedtoName}
              </span>
            </div>
          </div>
        </div>

        <div className="flex-shrink-0">
          {task.completed ? (
            <div className="badge badge-success badge-outline rounded-xl font-bold gap-1 p-3">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-3 h-3">
                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
              </svg>
              Listo
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onComplete(task.id, task.completed)}
              className="btn btn-ghost btn-sm rounded-xl text-xs font-bold hover:bg-primary/10 hover:text-primary transition-all opacity-0 group-hover:opacity-100"
            >
              Completar
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
