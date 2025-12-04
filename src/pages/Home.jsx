import { Link } from 'react-router-dom';
import { ROUTES } from '../constants/routes';

const Home = () => {
  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="text-center mb-5">
            <h1 className="display-4 mb-3">CourseApp!</h1>
            <p className="lead text-muted">
              Платформа для онлайн навчання з широким вибором курсів для розробників
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-6">
              <div className="card shadow-sm">
                <div className="card-body text-center p-4">
                  <div className="mb-3">
                    <i className="bi bi-book" style={{ fontSize: '3rem', color: '#0d6efd' }}></i>
                  </div>
                  <h3 className="h5 mb-3">Список курсів</h3>
                  <p className="text-muted mb-4">
                    Переглядайте всі доступні курси та знайдіть те, що вам підходить
                  </p>
                  <Link to={ROUTES.COURSES} className="btn btn-primary">
                    Перейти до курсів
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card shadow-sm">
                <div className="card-body text-center p-4">
                  <div className="mb-3">
                    <i className="bi bi-person" style={{ fontSize: '3rem', color: '#0d6efd' }}></i>
                  </div>
                  <h3 className="h5 mb-3">Профіль користувача</h3>
                  <p className="text-muted mb-4">
                    Перегляньте свій профіль та налаштування облікового запису
                  </p>
                  <Link to={ROUTES.PROFILE} className="btn btn-outline-primary">
                    Мій профіль
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="alert alert-info mt-5" role="alert">
            <h4 className="alert-heading">Про проект</h4>
            <p className="mb-0">
              Цей додаток демонструє роботу з React Router: базовий роутінг, 
              динамічні параметри, програмна навігація та URL параметри для фільтрації.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
