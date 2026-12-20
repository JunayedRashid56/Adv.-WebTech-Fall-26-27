import type { Student } from "@/types/student";

type StudentCardProps = Student;

export default function StudentCard({
  name,
  id,
  avatar,
  gpa,
  major,
}: StudentCardProps) {
  return (
    <div className="student-card">
      <div
        className="student-avatar"
        style={{ backgroundImage: `url(${avatar})` }}
      />

      <h2>{name}</h2>

      <p>Student ID: {id}</p>

      <p>Major: {major}</p>

      <p>GPA: {gpa}</p>
    </div>
  );
}
