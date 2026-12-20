import StudentCard from "@/components/StudentCard";
import type { Student } from "@/types/student";
import StatBadge from "@/components/StatBadge";
import DashboardHeader from "@/components/DashboardHeader";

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

export default function Home() {
  return (
    <main className="dashboard">
      <DashboardHeader
        title="Student Dashboard"
        tagline="Manage your academic journey in one place."
      />

      <div className="dashboard-stats">
        <StatBadge label="Total Students" value={students.length} />

        <StatBadge label="Total Courses" value="12" />

        <StatBadge label="Average GPA" value="3.80" />
      </div>

      <div className="student-grid">
        {students.map((student) => (
          <StudentCard
            key={student.id}
            name={student.name}
            id={student.id}
            avatar={student.avatar}
            gpa={student.gpa}
            major={student.major}
            courses={student.courses}
          />
        ))}
      </div>
    </main>
  );
}
