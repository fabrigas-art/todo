import { useState, useEffect } from 'react';
import { useAuth } from '../components/AuthContext';
import { useNavigate } from 'react-router-dom';
import TodoList from '../components/TodoList';
import TodoForm from '../components/TodoForm';

const TodoPage = () => {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    fetchTodos();
  }, [token, navigate]);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/todos', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      
      if (data.success) {
        setTodos(data.data);
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Failed to fetch todos');
    } finally {
      setLoading(false);
    }
  };

  const addTodo = async (title) => {
    try {
      const response = await fetch('/api/todos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ title }),
      });
      
      const data = await response.json();
      
      if (data.success) {
        setTodos([data.data, ...todos]);
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Failed to add todo');
    }
  };

  const toggleTodo = async (id) => {
    try {
      const response = await fetch(`/api/todos/${id}/toggle`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      const data = await response.json();
      
      if (data.success) {
        setTodos(todos.map(todo => 
          todo.id === id ? data.data : todo
        ));
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Failed to toggle todo');
    }
  };

  const deleteTodo = async (id) => {
    try {
      const response = await fetch(`/api/todos/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      const data = await response.json();
      
      if (data.success) {
        setTodos(todos.filter(todo => todo.id !== id));
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Failed to delete todo');
    }
  };

  const updateTodo = async (id, title) => {
    try {
      const todo = todos.find(t => t.id === id);
      const response = await fetch(`/api/todos/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ title, completed: todo.completed }),
      });
      
      const data = await response.json();
      
      if (data.success) {
        setTodos(todos.map(todo => 
          todo.id === id ? data.data : todo
        ));
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Failed to update todo');
    }
  };

  const deleteAllTodos = async () => {
    try {
      const response = await fetch('/api/todos', {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      const data = await response.json();
      
      if (data.success) {
        setTodos([]);
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Failed to delete all todos');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Todo App</h1>
        <div className="user-info">
          <span>Welcome, {user?.email}!</span>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </header>
      
      <main className="app-main">
        <TodoForm onAddTodo={addTodo} />
        
        {error && <div className="error-message">{error}</div>}
        
        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <>
            <div className="todo-actions">
              <button 
                onClick={deleteAllTodos} 
                className="delete-all-btn"
                disabled={todos.length === 0}
              >
                Delete All
              </button>
            </div>
            <TodoList 
              todos={todos} 
              onToggle={toggleTodo} 
              onDelete={deleteTodo}
              onUpdate={updateTodo}
            />
          </>
        )}
      </main>
    </div>
  );
};

export default TodoPage;
