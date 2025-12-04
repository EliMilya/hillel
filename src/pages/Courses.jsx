import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import CourseCard from '../components/CourseCard';
import { courses } from '../data/courses';

const Courses = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filteredCourses, setFilteredCourses] = useState(courses);

  const searchQuery = searchParams.get('search') || '';
  const levelFilter = searchParams.get('level') || 'all';

  useEffect(() => {
    let result = courses;

    if (searchQuery) {
      result = result.filter(course =>
        course.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (levelFilter !== 'all') {
      result = result.filter(course => course.level === levelFilter);
    }

    setFilteredCourses(result);
  }, [searchQuery, levelFilter]);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    const newParams = new URLSearchParams(searchParams);
    
    if (value) {
      newParams.set('search', value);
    } else {
      newParams.delete('search');
    }
    
    setSearchParams(newParams);
  };

  const handleLevelChange = (e) => {
    const value = e.target.value;
    const newParams = new URLSearchParams(searchParams);
    
    if (value === 'all') {
      newParams.delete('level');
    } else {
      newParams.set('level', value);
    }
    
    setSearchParams(newParams);
  };

  const clearFilters = () => {
    setSearchParams({});
  };

  return (
    <div className="container">
      <h1 className="mb-4">Список курсів</h1>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title mb-3">Фільтри</h5>
          <div className="row g-3">
            <div className="col-md-6">
              <label htmlFor="search" className="form-label">Пошук по назві</label>
              <input
                type="text"
                className="form-control"
                id="search"
                placeholder="Введіть назву курсу..."
                value={searchQuery}
                onChange={handleSearchChange}
              />
            </div>
            <div className="col-md-4">
              <label htmlFor="level" className="form-label">Рівень складності</label>
              <select
                className="form-select"
                id="level"
                value={levelFilter}
                onChange={handleLevelChange}
              >
                <option value="all">Всі рівні</option>
                <option value="beginner">Початковий</option>
                <option value="intermediate">Середній</option>
                <option value="advanced">Просунутий</option>
              </select>
            </div>
            <div className="col-md-2 d-flex align-items-end">
              <button 
                className="btn btn-secondary w-100" 
                onClick={clearFilters}
              >
                Скинути
              </button>
            </div>
          </div>

          {(searchQuery || levelFilter !== 'all') && (
            <div className="mt-3">
              <small className="text-muted">
                Активні фільтри: 
                {searchQuery && <span className="badge bg-info ms-2">Пошук: {searchQuery}</span>}
                {levelFilter !== 'all' && <span className="badge bg-info ms-2">Рівень: {levelFilter}</span>}
              </small>
            </div>
          )}
        </div>
      </div>

      <div className="mb-3">
        <h5>Знайдено курсів: {filteredCourses.length}</h5>
      </div>

      {filteredCourses.length === 0 ? (
        <div className="alert alert-warning" role="alert">
          Курсів за вашим запитом не знайдено. Спробуйте змінити фільтри.
        </div>
      ) : (
        <div className="row g-4">
          {filteredCourses.map(course => (
            <div key={course.id} className="col-md-6 col-lg-4">
              <CourseCard course={course} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Courses;
