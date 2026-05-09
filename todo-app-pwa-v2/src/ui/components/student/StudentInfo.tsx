import type { Student } from "../../../domain/student/student.type"

type Props = {
  student: Student | null;
  onRegisterStudentOpen: () => void;
}

export default function StudentInfo({ student, onRegisterStudentOpen }: Props) {
  return (
    <div
      className="card bg-base-100 shadow-xl shadow-primary/5 rounded-3xl overflow-hidden border border-primary/10"
    >
      <div className="card-body p-8 flex-row items-center justify-between gap-6">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="avatar placeholder">
              <div className="bg-primary/10 text-primary rounded-2xl w-12 h-12">
                <span className="text-xl font-bold">{student?.name?.[0] ?? "?"}</span>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-base-content leading-tight">
                {student?.name ?? "¡Hola, Estudiante!"}
              </h3>
              <p className="text-sm text-base-content/50 font-medium">
                {student?.studentKey ?? "Regístrate para comenzar"}
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onRegisterStudentOpen}
          className="btn btn-primary btn-md rounded-2xl normal-case font-bold px-6 shadow-lg shadow-primary/20 hover:scale-105 transition-transform"
        >
          {student ? "Cambiar Perfil" : "Empezar"}
        </button>
      </div>
    </div>
  )
}
