
import StudentCard from "@/components/StudentCard";
import type { Student } from "@/types/student";

const students: Student[] = [
  {
    name: "Rahim Ahmed",
    id: "23-12345-1",
    avatar: "https://i.pravatar.cc/150?img=12",
    gpa: 3.85,
    major: "Computer Science",
  },
  {
    name: "Karim Hasan",
    id: "23-12346-1",
    avatar: "https://i.pravatar.cc/150?img=13",
    gpa: 3.65,
    major: "Software Engineering",
  },
  {
    name: "Nusrat Jahan",
    id: "23-12347-1",
    avatar: "https://i.pravatar.cc/150?img=47",
    gpa: 3.95,
    major: "Computer Science",
  },
  {
    name: "Sadia Islam",
    id: "23-12348-1",
    avatar: "https://i.pravatar.cc/150?img=44",
    gpa: 3.75,
    major: "Information Technology",
  },
];

export default function Home() {
  return (
    <main className="dashboard">
      <h1>Student Dashboard</h1>

      <div className="student-grid">
        {students.map((student) => (
          <StudentCard
            key={student.id}
            name={student.name}
            id={student.id}
            avatar={student.avatar}
            gpa={student.gpa}
            major={student.major}
          />
        ))}
      </div>
    </main>
  );
}
