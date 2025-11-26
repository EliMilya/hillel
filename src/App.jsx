import { useState } from 'react';
import { Container, Card } from 'react-bootstrap';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import TodoFilter from './components/TodoFilter';

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');
  const [nextId, setNextId] = useState(1);

  const addTodo = (title) => {
    const newTodo = {
      id: nextId,
      title: title.trim(),
      completed: false,
    };
    setTodos([...todos, newTodo]);
    setNextId(nextId + 1);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const getFilteredTodos = () => {
    switch (filter) {
      case 'active':
        return todos.filter((todo) => !todo.completed);
      case 'completed':
        return todos.filter((todo) => todo.completed);
      default:
        return todos;
    }
  };

  const filteredTodos = getFilteredTodos();
  const activeCount = todos.filter((todo) => !todo.completed).length;
  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <Container className="py-5">
      <Card>
        <Card.Body>
          <Card.Title as="h1" className="text-center mb-4">
            Todo List
          </Card.Title>

          <TodoForm onAddTodo={addTodo} />

          <div className="mb-3">
            <small className="text-muted">
              Активних: {activeCount} | Виконаних: {completedCount} | Всього:{' '}
              {todos.length}
            </small>
          </div>

          <TodoFilter filter={filter} onFilterChange={setFilter} />

          <TodoList
            todos={filteredTodos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
          />
        </Card.Body>
      </Card>
    </Container>
  );
}

export default App;
