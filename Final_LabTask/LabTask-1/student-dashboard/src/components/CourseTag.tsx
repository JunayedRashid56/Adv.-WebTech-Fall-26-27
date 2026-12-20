
interface CourseTagProps {
  courseName: string;
  color: string;
}

export default function CourseTag({
  courseName,
  color,
}: CourseTagProps) {
  return (
    <span
      className="course-tag"
      style={{ backgroundColor: color }}
    >
      {courseName}
    </span>
  );
}
