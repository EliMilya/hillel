import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import { getCourseDetailPath } from '../constants/routes';

const CourseCard = ({ course }) => {
  const getLevelBadge = (level) => {
    const badges = {
      beginner: 'success',
      intermediate: 'warning',
      advanced: 'danger'
    };
    return badges[level] || 'secondary';
  };

  const getLevelText = (level) => {
    const texts = {
      beginner: 'Початковий',
      intermediate: 'Середній',
      advanced: 'Просунутий'
    };
    return texts[level] || level;
  };

  return (
    <div className="card h-100">
      <div className="card-body">
        <h5 className="card-title">{course.title}</h5>
        <div className="mb-2">
          <span className={`badge bg-${getLevelBadge(course.level)} me-2`}>
            {getLevelText(course.level)}
          </span>
          <span className="badge bg-secondary">{course.category}</span>
        </div>
        <p className="card-text text-muted small">
          {course.description.substring(0, 100)}...
        </p>
      </div>
      <div className="card-footer bg-transparent">
        <Link to={getCourseDetailPath(course.id)} className="btn btn-primary btn-sm">
          Детальніше
        </Link>
      </div>
    </div>
  );
}

CourseCard.propTypes = {
  course: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    level: PropTypes.oneOf(['beginner', 'intermediate', 'advanced']).isRequired,
    category: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    duration: PropTypes.string,
    instructor: PropTypes.string
  }).isRequired
};

export default CourseCard;
