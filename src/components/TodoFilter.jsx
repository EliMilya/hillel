import { ButtonGroup, Button } from 'react-bootstrap';
import PropTypes from 'prop-types';

const TodoFilter = ({ filter, onFilterChange }) => {
  return (
    <div className="mb-3">
      <ButtonGroup>
        <Button
          variant={filter === 'all' ? 'primary' : 'outline-primary'}
          onClick={() => onFilterChange('all')}
        >
          Всі
        </Button>
        <Button
          variant={filter === 'active' ? 'primary' : 'outline-primary'}
          onClick={() => onFilterChange('active')}
        >
          Активні
        </Button>
        <Button
          variant={filter === 'completed' ? 'primary' : 'outline-primary'}
          onClick={() => onFilterChange('completed')}
        >
          Виконані
        </Button>
      </ButtonGroup>
    </div>
  );
};

TodoFilter.propTypes = {
  filter: PropTypes.oneOf(['all', 'active', 'completed']).isRequired,
  onFilterChange: PropTypes.func.isRequired,
};

export default TodoFilter;
