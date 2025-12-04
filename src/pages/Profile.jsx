import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../constants/routes';

const Profile = () => {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-sm">
            <div className="card-header bg-primary text-white">
              <h2 className="h4 mb-0">Профіль користувача</h2>
            </div>
            <div className="card-body">
              <div className="row mb-4">
                <div className="col-md-4 text-center mb-3 mb-md-0">
                  <div className="bg-secondary rounded-circle d-inline-flex align-items-center justify-content-center" 
                       style={{ width: '150px', height: '150px' }}>
                    <span className="text-white" style={{ fontSize: '4rem' }}>👤</span>
                  </div>
                </div>
                <div className="col-md-8">
                  <h3 className="mb-3">Іван Іваненко</h3>
                  <div className="mb-2">
                    <strong>Email:</strong> ivan.ivanenko@example.com
                  </div>
                  <div className="mb-2">
                    <strong>Статус:</strong> <span className="badge bg-success">Активний</span>
                  </div>
                  <div className="mb-2">
                    <strong>Дата реєстрації:</strong> 15 листопада 2024
                  </div>
                  <div className="mb-2">
                    <strong>Завершено курсів:</strong> 3
                  </div>
                </div>
              </div>

              <hr />

              <h4 className="mb-3">Мої курси</h4>
              <div className="list-group mb-4">
                <div className="list-group-item">
                  <div className="d-flex w-100 justify-content-between">
                    <h5 className="mb-1">React для початківців</h5>
                    <span className="badge bg-success">Завершено</span>
                  </div>
                  <p className="mb-1 small text-muted">Прогрес: 100%</p>
                </div>
                <div className="list-group-item">
                  <div className="d-flex w-100 justify-content-between">
                    <h5 className="mb-1">JavaScript для початківців</h5>
                    <span className="badge bg-primary">В процесі</span>
                  </div>
                  <p className="mb-1 small text-muted">Прогрес: 65%</p>
                </div>
                <div className="list-group-item">
                  <div className="d-flex w-100 justify-content-between">
                    <h5 className="mb-1">TypeScript Fundamentals</h5>
                    <span className="badge bg-warning text-dark">Розпочато</span>
                  </div>
                  <p className="mb-1 small text-muted">Прогрес: 20%</p>
                </div>
              </div>

              <div className="d-grid gap-2">
                <button 
                  className="btn btn-primary btn-lg" 
                  onClick={() => navigate(ROUTES.COURSES)}
                >
                  Перейти до курсів
                </button>
                <button 
                  className="btn btn-outline-secondary"
                  onClick={() => navigate(ROUTES.HOME)}
                >
                  На головну
                </button>
              </div>
            </div>
          </div>

          <div className="alert alert-info mt-4" role="alert">
            <strong>Примітка:</strong> Це демонстраційна сторінка профілю. 
            Кнопки використовують хук useNavigate() для програмної навігації.
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
