import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [tasks, setTasks] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    dueDate: '',
    priority: 'Low',
    status: 'Pending'
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await axios.get('/api/tasks');
      setTasks(response.data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`/api/tasks/${editingId}`, formData);
        setEditingId(null);
      } else {
        await axios.post('/api/tasks', formData);
      }
      setFormData({ title: '', dueDate: '', priority: 'Low', status: 'Pending' });
      fetchTasks();
    } catch (error) {
      console.error('Error saving task:', error);
    }
  };

  const handleEdit = (task) => {
    setFormData({
      title: task.title,
      dueDate: task.dueDate.split('T')[0],
      priority: task.priority,
      status: task.status
    });
    setEditingId(task._id);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/tasks/${id}`);
      fetchTasks();
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  return (
    <div className="card" style={{ padding: '30px', maxWidth: '1200px', margin: '2rem auto', minHeight: '80vh' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px', color: '#4a5568', fontSize: '2.5rem', fontWeight: '700' }}>
        Task Manager
      </h1>

      <form onSubmit={handleSubmit} className="card" style={{ padding: '25px', marginBottom: '30px' }}>
        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', alignItems: 'end' }}>
          <input
            type="text"
            name="title"
            placeholder="Task title..."
            value={formData.title}
            onChange={handleInputChange}
            required
            className="card"
            style={{ padding: '12px 20px', minWidth: '250px', border: '2px solid #e2e8f0', borderRadius: '12px', fontSize: '16px' }}
          />
          <input
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleInputChange}
            required
            style={{ padding: '12px 20px', border: '2px solid #e2e8f0', borderRadius: '12px', fontSize: '16px' }}
          />
          <select
            name="priority"
            value={formData.priority}
            onChange={handleInputChange}
            style={{ padding: '12px 20px', border: '2px solid #e2e8f0', borderRadius: '12px', fontSize: '16px' }}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
          <select
            name="status"
            value={formData.status}
            onChange={handleInputChange}
            style={{ padding: '12px 20px', border: '2px solid #e2e8f0', borderRadius: '12px', fontSize: '16px' }}
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
          <button type="submit" className="btn btn-add">
            {editingId ? 'Update Task' : 'Add Task'}
          </button>
        </div>
      </form>

      <div className="table-container card" style={{ padding: '25px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '15px' }}>
          <thead>
            <tr style={{ background: 'rgba(255,255,255,0.7)' }}>
              <th style={{ padding: '16px 12px', textAlign: 'left', fontWeight: '600', color: '#4a5568' }}>Title</th>
              <th style={{ padding: '16px 12px', textAlign: 'left', fontWeight: '600', color: '#4a5568' }}>Due Date</th>
              <th style={{ padding: '16px 12px', textAlign: 'left', fontWeight: '600', color: '#4a5568' }}>Priority</th>
              <th style={{ padding: '16px 12px', textAlign: 'left', fontWeight: '600', color: '#4a5568' }}>Status</th>
              <th style={{ padding: '16px 12px', textAlign: 'left', fontWeight: '600', color: '#4a5568' }}>Created</th>
              <th style={{ padding: '16px 12px', textAlign: 'left', fontWeight: '600', color: '#4a5568' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task._id} style={{ transition: 'background 0.2s' }} className="hover:bg-gray-50">
                <td style={{ padding: '16px 12px', borderBottom: '1px solid #f1f5f9' }}>{task.title}</td>
                <td style={{ padding: '16px 12px', borderBottom: '1px solid #f1f5f9' }}>{new Date(task.dueDate).toLocaleDateString()}</td>
                <td style={{ padding: '16px 12px', borderBottom: '1px solid #f1f5f9' }}>
                  <span className={`badge priority-${task.priority.toLowerCase()}`}>{task.priority}</span>
                </td>
                <td style={{ padding: '16px 12px', borderBottom: '1px solid #f1f5f9' }}>
                  <span className={`badge status-${task.status.toLowerCase().replace(' ', '-')} `}>{task.status}</span>
                </td>
                <td style={{ padding: '16px 12px', borderBottom: '1px solid #f1f5f9' }}>{new Date(task.createdAt).toLocaleDateString()}</td>
                <td style={{ padding: '16px 12px', borderBottom: '1px solid #f1f5f9' }}>
                  <button className="btn btn-edit" onClick={() => handleEdit(task)} style={{ marginRight: '8px' }}>Edit</button>
                  <button className="btn btn-delete" onClick={() => handleDelete(task._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {tasks.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px', color: '#94a3b8' }}>
            No tasks yet. Add one above! ✨
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

