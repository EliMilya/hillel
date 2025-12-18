import {useSelector, useDispatch} from 'react-redux';
import {Container, Card} from 'react-bootstrap';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import TodoFilter from './components/TodoFilter';
import {
    addTodo,
    toggleTodo,
    deleteTodo,
    setFilter,
    selectFilteredTodos,
    selectFilter,
    selectActiveCount,
    selectCompletedCount,
    selectTotalCount,
} from './store/todos/todosSlice';

function App() {
    const dispatch = useDispatch();

    const filteredTodos = useSelector(selectFilteredTodos);
    const filter = useSelector(selectFilter);
    const activeCount = useSelector(selectActiveCount);
    const completedCount = useSelector(selectCompletedCount);
    const totalCount = useSelector(selectTotalCount);

    const handleAddTodo = (title) => {
        dispatch(addTodo(title));
    };

    const handleToggleTodo = (id) => {
        dispatch(toggleTodo(id));
    };

    const handleDeleteTodo = (id) => {
        dispatch(deleteTodo(id));
    };

    const handleFilterChange = (newFilter) => {
        dispatch(setFilter(newFilter));
    };

    return (
        <Container className="py-5">
            <Card>
                <Card.Body>
                    <Card.Title as="h1" className="text-center mb-4">
                        Todo List
                    </Card.Title>

                    <TodoForm onAddTodo={handleAddTodo}/>

                    <div className="mb-3">
                        <small className="text-muted">
                            Активних: {activeCount} | Виконаних: {completedCount} | Всього:{' '}
                            {totalCount}
                        </small>
                    </div>

                    <TodoFilter filter={filter} onFilterChange={handleFilterChange}/>

                    <TodoList
                        todos={filteredTodos}
                        onToggle={handleToggleTodo}
                        onDelete={handleDeleteTodo}
                    />
                </Card.Body>
            </Card>
        </Container>
    );
}

export default App;