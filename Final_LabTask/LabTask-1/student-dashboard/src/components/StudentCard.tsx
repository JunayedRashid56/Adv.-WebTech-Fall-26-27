
import type { Student } from "@/types/student";
import CourseTag from "./CourseTag";

type StudentCardProps = Student;

export default function StudentCard({
  name,
  id,
  avatar,
  gpa,
  major,
  courses,
}: StudentCardProps) {
  const colors = [
    "#dbeafe",
    "#dcfce7",
    "#fef3c7",
    "#fce7f3",
  ];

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

      <div className="courses">
        <h3>Enrolled Courses</h3>

        <div className="course-list">
          {courses.map((course, index) => (
            <CourseTag
              key={course}
              courseName={course}
              color={colors[index % colors.length]}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
