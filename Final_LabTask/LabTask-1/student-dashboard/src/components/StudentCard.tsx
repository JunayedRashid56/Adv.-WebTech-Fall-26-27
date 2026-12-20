
import PropTypes from "prop-types";
import type { Student } from "@/types/student";
import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";

type StudentCardProps = Student;

const StudentCard = Object.assign(
  function StudentCard({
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

        <StatBadge label="GPA" value={gpa} />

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
  },
  {
    propTypes: {
      name: PropTypes.string.isRequired,
      id: PropTypes.string.isRequired,
      avatar: PropTypes.string.isRequired,
      gpa: PropTypes.number.isRequired,
      major: PropTypes.string.isRequired,
      courses: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
    },
  }
);

export default StudentCard;
