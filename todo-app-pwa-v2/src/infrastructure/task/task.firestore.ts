import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import type { Task } from "../../domain/task/task.type";
import { db } from "../firebase/firebase.config";

const TASKS_COLLECTION = "tasks";

type CreateTaskInput = {
  title: string;
  assignedto: string;
  assignedtoName: string;
};

export async function createTaskInFirestore(
  input: CreateTaskInput
): Promise<void> {
  await addDoc(collection(db, TASKS_COLLECTION), {
    title: input.title,
    completed: false,
    assignedto: input.assignedto,
    assignedtoName: input.assignedtoName,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function toggleTaskCompletedInFirestore(
  taskId: string,
  completed: boolean
): Promise<void> {
  const taskRef = doc(db, TASKS_COLLECTION, taskId);

  await updateDoc(taskRef, {
    completed: !completed,
    updatedAt: serverTimestamp(),
  });
}

export function subscribeTasksRealtime(
  studentId: string,
  onChange: (tasks: Task[]) => void
): () => void {
  const tasksRef = collection(db, TASKS_COLLECTION);
  
  // Simplificamos la consulta eliminando el orderBy para evitar requerir un índice compuesto manual
  // y aseguramos que las tareas se muestren inmediatamente.
  const q = query(
    tasksRef,
    where("assignedto", "==", studentId)
  );

  return onSnapshot(q, 
    (snapshot) => {
      const tasks: Task[] = snapshot.docs.map((document) => {
        const data = document.data();

        return {
          id: document.id,
          title: data.title as string,
          completed: data.completed as boolean,
          assignedto: (data.assignedto || data.assignedTo) as string,
          assignedtoName: (data.assignedtoName || data.assignedToName) as string,
          createdAt: data.createdAt,
        };
      });

      // Ordenamos en memoria para no depender de índices compuestos de Firestore
      const sortedTasks = tasks.sort((a, b) => {
        const dateA = a.createdAt?.seconds ?? 0;
        const dateB = b.createdAt?.seconds ?? 0;
        return dateB - dateA; 
      });

      onChange(sortedTasks);
    },
    (error) => {
      console.error("Error en subscribeTasksRealtime:", error);
    }
  );
}
