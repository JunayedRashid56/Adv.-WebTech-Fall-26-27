
import DashboardHeader from "./DashboardHeader";
import StudentCard from "./StudentCard";
import StatBadge from "./StatBadge";
import type { Student } from "@/types/student";

const students: Student[] = [
  {
    name: "Rahim Ahmed",
    id: "23-12345-1",
    avatar: "https://i.pravatar.cc/150?img=12",
    gpa: 3.85,
    major: "Computer Science",
    courses: ["Data Structures", "Database", "Networking"],
  },
  {
    name: "Karim Hasan",
    id: "23-12346-1",
    avatar: "https://i.pravatar.cc/150?img=13",
    gpa: 3.65,
    major: "Software Engineering",
    courses: ["Web Development", "OOP", "Algorithms"],
  },
  {
    name: "Nusrat Jahan",
    id: "23-12347-1",
    avatar: "https://i.pravatar.cc/150?img=47",
    gpa: 3.95,
    major: "Computer Science",
    courses: ["Machine Learning", "AI", "Statistics"],
  },
  {
    name: "Sadia Islam",
    id: "23-12348-1",
    avatar: "https://i.pravatar.cc/150?img=44",
    gpa: 3.75,
    major: "Information Technology",
    courses: ["Cyber Security", "Networking", "Cloud Computing"],
  },
];

export default function App() {
  const averageGPA =
    students.reduce((total, student) => total + student.gpa, 0) /
    students.length;

  const totalCourses = students.reduce(
    (total, student) => total + student.courses.length,
    0
  );

  return (
    <main className="dashboard">
      <DashboardHeader
        title="Student Dashboard"
        tagline="Manage your academic journey in one place."
      />

      <section id="overview" className="dashboard-stats">
        <StatBadge
          label="Total Students"
          value={students.length}
        />

        <StatBadge
          label="Total Courses"
          value={totalCourses}
        />

        <StatBadge
          label="Average GPA"
          value={averageGPA.toFixed(2)}
        />
      </section>

      <section id="students">
        <h2 className="section-title">Our Students</h2>

        <div className="student-grid">
          {students.map((student) => (
            <StudentCard
              key={student.id}
              {...student}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
