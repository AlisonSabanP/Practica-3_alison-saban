import { createTaskInFirestore } from "../../infrastructure/task/task.firestore";

export default async function createTask(
  title: string,
  assignedto: string,
  assignedtoName: string
): Promise<void> {
  const cleanTitle = title.trim();

  if (!cleanTitle) {
    throw new Error("El título es obligatorio.");
  }

  if (!assignedto) {
    throw new Error("Debes seleccionar un estudiante.");
  }

  await createTaskInFirestore({
    title: cleanTitle,
    assignedto,
    assignedtoName,
  });
}
