import TaskForm from "../components/task/TaskForm"
import TaskList from "../components/task/TaskList"
import StudentInfo from "../components/student/StudentInfo"
import StudentRegisterDialog from "../components/student/StudentRegisterDialog"
import useTaskActions from "../../application/task/useTaskActions";
import useStudentActions from "../../application/student/useStudentActions";
function HomePage() {

  const {
    student,
    students,
    isRegisterOpen,
    openRegisterDialog,
    closeRegisterDialog,
    registerCurrentStudent,
  } = useStudentActions();

  const {
    tasks,
    isLoading,
    addTask,
    onComplete,
  } = useTaskActions(student?.id);

  return (
    <div className="flex flex-col min-h-screen bg-base-200/50">
      <header
        className="sticky top-0 z-20 px-6 py-4 bg-base-100/80 backdrop-blur-md border-b border-base-content/5"
      >
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight text-primary">
            <span className="text-secondary">⭐To Do App⭐</span>
          </h1>
        </div>
      </header>

      <main
        className="flex flex-col flex-1 gap-10 px-6 py-10 w-full max-w-2xl mx-auto"
      >
        <section className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <StudentInfo
            student={student}
            onRegisterStudentOpen={openRegisterDialog}
          />
        </section>

        <section className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
          <h2 className="text-sm font-bold uppercase tracking-widest text-base-content/40 mb-4 px-2">
            Nueva Tarea
          </h2>
          <TaskForm addTask={addTask} students={students} currentStudent={student} />
        </section>

        <section className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-sm font-bold uppercase tracking-widest text-base-content/40">
              Mis Tareas
            </h2>
            <div className="badge badge-primary badge-outline">{tasks.length}</div>
          </div>
          <TaskList tasks={tasks} onComplete={onComplete} />
        </section>
      </main>

      <StudentRegisterDialog
        isOpen={isRegisterOpen}
        onClose={closeRegisterDialog}
        onRegister={registerCurrentStudent}
      />

      <footer className="py-10 text-center opacity-40 hover:opacity-100 transition-opacity">
        <p className="text-sm font-medium">UMES • {new Date().getFullYear()}</p>
      </footer>
    </div>
  )
}

export default HomePage
