import { useState, useEffect } from 'react'
import { Student } from '../../../domain/student/student.type';

type Props = {
  students: Student[];
  currentStudent: Student | null;
  addTask: (
    title: string,
    assignedto: string,
    assignedtoName: string
  ) => Promise<void>;
};

export default function TaskForm({ students, currentStudent, addTask }: Props) {
  const [title, setTitle] = useState('');
  const [assignedto, setAssignedto] = useState(currentStudent?.id || '');

  useEffect(() => {
    if (currentStudent && !assignedto) {
      setAssignedto(currentStudent.id);
    }
  }, [currentStudent, assignedto]);

  const addTaskSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !assignedto) return;

    const studentName = students.find(s => s.id === assignedto)?.name || '';

    try {
      await addTask(title.trim(), assignedto, studentName);
      setTitle("");
      setAssignedto(currentStudent?.id || "");
    } catch (err) {
      console.error("Error al agregar tarea:", err);
    }
  }

  return (
    <form
      onSubmit={addTaskSubmit}
      className="card bg-base-100 shadow-xl shadow-secondary/5 rounded-3xl overflow-visible border border-secondary/10"
    >
      <div className="card-body p-6 flex flex-col sm:flex-row items-end gap-4">
        <div className="form-control flex-1 w-full">
          <label className="label px-1 py-1">
            <span className="label-text font-bold text-xs uppercase tracking-wider text-base-content/40">Detalle de la tarea</span>
          </label>
          <input
            id="task-title"
            type="text"
            value={title}
            placeholder="Tarea por asignar"
            onChange={(e) => setTitle(e.target.value)}
            className="input input-bordered w-full rounded-2xl bg-base-200/30 border-none focus:ring-2 focus:ring-primary/20 focus:bg-base-100 transition-all text-sm font-medium"
          />
        </div>

        <div className="form-control flex-1 w-full">
          <label className="label px-1 py-1">
            <span className="label-text font-bold text-xs uppercase tracking-wider text-base-content/40">Asignar a</span>
          </label>
          <div className="relative w-full">
            <select
              id="task-student"
              value={assignedto}
              onChange={(e) => setAssignedto(e.target.value)}
              className="select select-bordered w-full rounded-2xl bg-base-200/30 border-none focus:ring-2 focus:ring-primary/20 focus:bg-base-100 transition-all text-sm font-medium appearance-none"
            >
              <option value="" disabled>Seleccionar estudiante</option>
              {students.map((student) => (
                <option key={student.id} value={student.id}>
                  {student.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={!title.trim() || !assignedto}
          className={`btn btn-secondary btn-md rounded-2xl px-8 shadow-lg transition-all normal-case font-bold
            ${title.trim() && assignedto ? 'shadow-secondary/20 hover:scale-105 active:scale-95' : 'opacity-50'}`}
        >
          <span>Añadir Tarea</span>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
        </button>
      </div>
    </form>
  )
}
