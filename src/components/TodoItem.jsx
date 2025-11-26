import { ListGroup, Button, FormCheck } from 'react-bootstrap';
import PropTypes from 'prop-types';

const TodoItem = ({ todo, onToggle, onDelete }) => {
  return (
    <ListGroup.Item className="d-flex justify-content-between align-items-center">
      <div className="d-flex align-items-center flex-grow-1">
        <FormCheck
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="me-3"
        />
        <span
          style={{
            textDecoration: todo.completed ? 'line-through' : 'none',
            color: todo.completed ? '#6c757d' : '#000',
          }}
        >
          {todo.title}
        </span>
      </div>
      <Button variant="danger" size="sm" onClick={() => onDelete(todo.id)}>
        Видалити
      </Button>
    </ListGroup.Item>
  );
};

TodoItem.propTypes = {
  todo: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    completed: PropTypes.bool.isRequired,
  }).isRequired,
  onToggle: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default TodoItem;
