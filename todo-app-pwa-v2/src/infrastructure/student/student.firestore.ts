import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import type { Student } from "../../domain/student/student.type";
import { db } from "../firebase/firebase.config";

export function subscribeStudentsRealtime(
  onChange: (students: Student[]) => void
): () => void {
  const studentsRef = collection(db, "students");
  const q = query(studentsRef, orderBy("name", "asc"));

  return onSnapshot(q, (snapshot) => {
    const students: Student[] = snapshot.docs.map((document) => {
      const data = document.data();
      return {
        id: document.id,
        name: data.name as string,
        studentKey: data.studentKey as string,
        createdAt: data.createdAt?.seconds ?? 0,
        updatedAt: data.updatedAt?.seconds ?? 0,
      };
    });
    onChange(students);
  });
}
