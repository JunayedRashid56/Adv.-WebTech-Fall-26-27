
import PropTypes from "prop-types";

interface DashboardHeaderProps {
  title: string;
  tagline: string;
}

const DashboardHeader = Object.assign(
  function DashboardHeader({
    title,
    tagline,
  }: DashboardHeaderProps) {
    return (
      <header className="dashboard-header">
        <div className="header-content">
          <div>
            <h1>{title}</h1>
            <p>{tagline}</p>
          </div>

          <nav className="navbar">
            <a href="#overview">Overview</a>
            <a href="#students">Students</a>
            <a href="#courses">Courses</a>
          </nav>
        </div>
      </header>
    );
  },
  {
    propTypes: {
      title: PropTypes.string.isRequired,
      tagline: PropTypes.string.isRequired,
    },
  }
);

export default DashboardHeader;
