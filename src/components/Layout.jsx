import { Outlet, Link, useLocation } from 'react-router-dom';
import { ROUTES } from '../constants/routes';

const Layout = () => {
  const location = useLocation();

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container">
          <Link className="navbar-brand" to={ROUTES.HOME}>CourseApp</Link>
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link 
                  className={`nav-link ${location.pathname === ROUTES.HOME ? 'active' : ''}`} 
                  to={ROUTES.HOME}
                >
                  Головна
                </Link>
              </li>
              <li className="nav-item">
                <Link 
                  className={`nav-link ${location.pathname.startsWith('/courses') ? 'active' : ''}`} 
                  to={ROUTES.COURSES}
                >
                  Курси
                </Link>
              </li>
              <li className="nav-item">
                <Link 
                  className={`nav-link ${location.pathname === ROUTES.PROFILE ? 'active' : ''}`} 
                  to={ROUTES.PROFILE}
                >
                  Профіль
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container mt-4">
        <div className="alert alert-info" role="alert">
          <strong>Поточний маршрут:</strong> {location.pathname}
        </div>
      </div>

      <main className="container mt-4">
        <Outlet />
      </main>

      <footer className="mt-5 py-3 bg-light">
        <div className="container text-center">
          <p className="text-muted mb-0">© 2024 CourseApp. React Router Demo.</p>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
