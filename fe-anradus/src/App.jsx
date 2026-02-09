import { useEffect, useState } from 'react';
import { taskService } from './services/taskService';
import { TaskItem } from './components/TaskItem';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
  });
  const [editingTask, setEditingTask] = useState(null);
  const [editFormData, setEditFormData] = useState({});

  // Fetch all tasks
  const fetchTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await taskService.getAllTasks();
      setTasks(data);
    } catch (err) {
      setError('Failed to load tasks. Make sure backend is running on port 3001');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Create new task
  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      setError('Task title is required');
      return;
    }

    try {
      const newTask = await taskService.createTask({
        title: formData.title,
        description: formData.description,
        priority: formData.priority,
      });
      setTasks([newTask, ...tasks]);
      setFormData({ title: '', description: '', priority: 'medium' });
      setError(null);
    } catch (err) {
      setError('Failed to create task');
      console.error(err);
    }
  };

  // Toggle task completion
  const handleToggleTask = async (id, currentCompleted) => {
    try {
      const updatedTask = await taskService.updateTask(id, {
        completed: !currentCompleted,
      });
      setTasks(tasks.map((t) => (t.id === id ? updatedTask : t)));
    } catch (err) {
      setError('Failed to update task');
      console.error(err);
    }
  };

  // Start editing task
  const handleEditTask = (task) => {
    setEditingTask(task.id);
    setEditFormData({
      title: task.title,
      description: task.description,
      priority: task.priority,
    });
  };

  // Save edited task
  const handleSaveEditTask = async (id) => {
    if (!editFormData.title.trim()) {
      setError('Task title is required');
      return;
    }

    try {
      const updatedTask = await taskService.updateTask(id, editFormData);
      setTasks(tasks.map((t) => (t.id === id ? updatedTask : t)));
      setEditingTask(null);
      setEditFormData({});
      setError(null);
    } catch (err) {
      setError('Failed to update task');
      console.error(err);
    }
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingTask(null);
    setEditFormData({});
  };

  // Delete task
  const handleDeleteTask = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await taskService.deleteTask(id);
        setTasks(tasks.filter((t) => t.id !== id));
        setError(null);
      } catch (err) {
        setError('Failed to delete task');
        console.error(err);
      }
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>📋 Task Management</h1>
        <p>Manage your daily tasks efficiently</p>
      </div>

      {error && <div className="error">{error}</div>}

      {/* Create Task Form */}
      <form onSubmit={handleCreateTask} className="input-group">
        <input
          type="text"
          placeholder="Enter task title..."
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />
        <input
          type="text"
          placeholder="Add description (optional)..."
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
        />
        <select
          value={formData.priority}
          onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button type="submit">Add Task</button>
      </form>

      {/* Tasks List */}
      {loading ? (
        <div className="loading">Loading tasks...</div>
      ) : tasks.length === 0 ? (
        <div className="empty-state">
          <p>No tasks yet. Create one to get started! 🚀</p>
        </div>
      ) : (
        <div className="tasks-list">
          {tasks.map((task) => (
            <div key={task.id}>
              {editingTask === task.id ? (
                <div className="edit-form">
                  <input
                    type="text"
                    value={editFormData.title}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, title: e.target.value })
                    }
                    placeholder="Task title"
                  />
                  <textarea
                    value={editFormData.description}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        description: e.target.value,
                      })
                    }
                    placeholder="Task description"
                  />
                  <select
                    value={editFormData.priority}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, priority: e.target.value })
                    }
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                  <div className="edit-form-actions">
                    <button
                      className="save-btn"
                      onClick={() => handleSaveEditTask(task.id)}
                    >
                      Save
                    </button>
                    <button
                      className="cancel-btn"
                      onClick={handleCancelEdit}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <TaskItem
                  task={task}
                  onToggle={handleToggleTask}
                  onEdit={handleEditTask}
                  onDelete={handleDeleteTask}
                />
              )}
            </div>
          ))}
        </div>
      )}

      {/* Footer */}
      <div style={{ marginTop: '30px', textAlign: 'center', fontSize: '12px', color: '#999' }}>
        <p>Total Tasks: {tasks.length} | Completed: {tasks.filter(t => t.completed).length}</p>
      </div>
    </div>
  );
}

export default App;
