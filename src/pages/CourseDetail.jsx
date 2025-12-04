import { useParams, useNavigate } from 'react-router-dom';
import { ROUTES } from '../constants/routes';
import { courses } from '../data/courses';

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const course = courses.find(c => c.id === parseInt(id));

  if (!course) {
    return (
      <div className="container">
        <div className="alert alert-danger" role="alert">
          <h4 className="alert-heading">Курс не знайдено</h4>
          <p>Курс з ID {id} не існує.</p>
          <hr />
          <button 
            className="btn btn-primary" 
            onClick={() => navigate(ROUTES.COURSES)}
          >
            Повернутися до списку курсів
          </button>
        </div>
      </div>
    );
  }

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
    <div className="container">
      <div className="mb-3">
        <button 
          className="btn btn-outline-secondary me-2" 
          onClick={() => navigate(-1)}
        >
          ← Назад
        </button>
        <button 
          className="btn btn-outline-primary" 
          onClick={() => navigate(ROUTES.COURSES)}
        >
          До списку курсів
        </button>
      </div>

      <div className="card shadow-sm">
        <div className="card-header bg-primary text-white">
          <h1 className="h3 mb-0">{course.title}</h1>
        </div>
        <div className="card-body">
          <div className="row">
            <div className="col-md-8">
              <h5 className="mb-3">Опис курсу</h5>
              <p className="lead">{course.description}</p>

              <hr className="my-4" />

              <h5 className="mb-3">Детальна інформація</h5>
              <div className="row">
                <div className="col-sm-6 mb-3">
                  <strong>Рівень складності:</strong>
                  <div className="mt-2">
                    <span className={`badge bg-${getLevelBadge(course.level)} fs-6`}>
                      {getLevelText(course.level)}
                    </span>
                  </div>
                </div>
                <div className="col-sm-6 mb-3">
                  <strong>Категорія:</strong>
                  <div className="mt-2">
                    <span className="badge bg-secondary fs-6">{course.category}</span>
                  </div>
                </div>
                <div className="col-sm-6 mb-3">
                  <strong>Тривалість:</strong>
                  <p className="mb-0 mt-1">{course.duration}</p>
                </div>
                <div className="col-sm-6 mb-3">
                  <strong>Викладач:</strong>
                  <p className="mb-0 mt-1">{course.instructor}</p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card bg-light">
                <div className="card-body">
                  <h5 className="card-title">Записатися на курс</h5>
                  <p className="card-text small text-muted">
                    Почніть навчання прямо зараз!
                  </p>
                  <button className="btn btn-success w-100 mb-2">
                    Записатися
                  </button>
                  <button className="btn btn-outline-secondary w-100">
                    Додати до обраного
                  </button>
                </div>
              </div>

              <div className="card mt-3">
                <div className="card-body">
                  <h6 className="card-title">Що ви отримаєте:</h6>
                  <ul className="list-unstyled small">
                    <li className="mb-2">✓ Відео уроки</li>
                    <li className="mb-2">✓ Практичні завдання</li>
                    <li className="mb-2">✓ Сертифікат після завершення</li>
                    <li className="mb-2">✓ Підтримка викладача</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="card-footer text-muted">
          <small>ID курсу: {course.id}</small>
        </div>
      </div>
    </div>
  );
}

export default CourseDetail;
