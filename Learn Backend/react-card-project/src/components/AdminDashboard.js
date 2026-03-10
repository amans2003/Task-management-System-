import React, { useState, useContext } from 'react';
import AuthContext from '../context/AuthContext';
import './Dashboard.css';

function AdminDashboard() {
  const { users, tasks, addTask, getAllAnswers, logout, currentUser } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('tasks');
  const [showAddTask, setShowAddTask] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    assignedTo: []
  });
  const [selectedTask, setSelectedTask] = useState(null);

  const regularUsers = users.filter(u => u.role === 'user');
  const allAnswers = getAllAnswers();

  const handleAssignTask = (e) => {
    e.preventDefault();
    if (newTask.title && newTask.assignedTo.length > 0) {
      addTask({
        title: newTask.title,
        description: newTask.description,
        assignedTo: newTask.assignedTo,
        createdBy: currentUser.id
      });
      setNewTask({ title: '', description: '', assignedTo: [] });
      setShowAddTask(false);
    }
  };

  const handleUserSelect = (userId) => {
    const selected = newTask.assignedTo.includes(userId)
      ? newTask.assignedTo.filter(id => id !== userId)
      : [...newTask.assignedTo, userId];
    setNewTask({ ...newTask, assignedTo: selected });
  };

  const getUserById = (userId) => {
    return users.find(u => u.id === userId);
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <div className="dashboard-user">
          <span>Welcome, {currentUser.name}</span>
          <button onClick={logout} className="logout-btn">Logout</button>
        </div>
      </div>

      <div className="dashboard-tabs">
        <button 
          className={`tab ${activeTab === 'tasks' ? 'active' : ''}`}
          onClick={() => setActiveTab('tasks')}
        >
          Manage Tasks
        </button>
        <button 
          className={`tab ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          View Users
        </button>
        <button 
          className={`tab ${activeTab === 'answers' ? 'active' : ''}`}
          onClick={() => setActiveTab('answers')}
        >
          Received Answers ({allAnswers.length})
        </button>
      </div>

      <div className="dashboard-content">
        {activeTab === 'tasks' && (
          <div className="tasks-section">
            <div className="section-header">
              <h2>Tasks</h2>
              <button onClick={() => setShowAddTask(!showAddTask)} className="add-btn">
                {showAddTask ? 'Cancel' : '+ Add Task'}
              </button>
            </div>

            {showAddTask && (
              <div className="add-task-form">
                <h3>Assign New Task</h3>
                <form onSubmit={handleAssignTask}>
                  <div className="form-group">
                    <label>Task Title</label>
                    <input
                      type="text"
                      value={newTask.title}
                      onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                      placeholder="Enter task title"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Description</label>
                    <textarea
                      value={newTask.description}
                      onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                      placeholder="Enter task description"
                      rows="4"
                    />
                  </div>
                  <div className="form-group">
                    <label>Assign to Users</label>
                    <div className="user-selection">
                      {regularUsers.map(user => (
                        <label key={user.id} className="user-checkbox">
                          <input
                            type="checkbox"
                            checked={newTask.assignedTo.includes(user.id)}
                            onChange={() => handleUserSelect(user.id)}
                          />
                          {user.name} ({user.username})
                        </label>
                      ))}
                    </div>
                  </div>
                  <button type="submit" className="submit-btn">Assign Task</button>
                </form>
              </div>
            )}

            <div className="tasks-list">
              {tasks.length === 0 ? (
                <p className="no-data">No tasks assigned yet.</p>
              ) : (
                tasks.map(task => {
                  const assignedUsers = task.assignedTo.map(id => getUserById(id)).filter(Boolean);
                  const taskAnswers = allAnswers.filter(a => a.taskId === task.id);
                  
                  return (
                    <div key={task.id} className="task-card">
                      <div className="task-info">
                        <h4>{task.title}</h4>
                        <p>{task.description}</p>
                        <div className="assigned-users">
                          <strong>Assigned to: </strong>
                          {assignedUsers.map(user => (
                            <span key={user.id} className="user-tag">{user.name}</span>
                          ))}
                        </div>
                      </div>
                      <div className="task-actions">
                        <span className="answer-count">{taskAnswers.length} answers</span>
                        <button 
                          className="view-answers-btn"
                          onClick={() => setSelectedTask(task)}
                        >
                          View Answers
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="users-section">
            <h2>Registered Users</h2>
            <div className="users-grid">
              {regularUsers.map(user => (
                <div key={user.id} className="user-card">
                  <div className="user-avatar">{user.name.charAt(0)}</div>
                  <div className="user-details">
                    <h4>{user.name}</h4>
                    <p>@{user.username}</p>
                    <p>{user.email}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'answers' && (
          <div className="answers-section">
            <h2>Received Answers</h2>
            {allAnswers.length === 0 ? (
              <p className="no-data">No answers received yet.</p>
            ) : (
              <div className="answers-list">
                {allAnswers.map(answer => {
                  const user = getUserById(answer.userId);
                  const task = tasks.find(t => t.id === answer.taskId);
                  return (
                    <div key={answer.id} className="answer-card">
                      <div className="answer-header">
                        <strong>{user?.name}</strong> answered task:
                        <span className="task-title"> {task?.title}</span>
                      </div>
                      <div className="answer-content">
                        {answer.answer}
                      </div>
                      <div className="answer-meta">
                        Submitted: {new Date(answer.submittedAt).toLocaleString()}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {selectedTask && (
        <div className="modal-overlay" onClick={() => setSelectedTask(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Answers for: {selectedTask.title}</h3>
              <button onClick={() => setSelectedTask(null)} className="close-btn">&times;</button>
            </div>
            <div className="modal-content">
              {allAnswers.filter(a => a.taskId === selectedTask.id).length === 0 ? (
                <p className="no-data">No answers yet.</p>
              ) : (
                allAnswers.filter(a => a.taskId === selectedTask.id).map(answer => {
                  const user = getUserById(answer.userId);
                  return (
                    <div key={answer.id} className="modal-answer">
                      <div className="answer-user">
                        <strong>{user?.name}</strong> says:
                      </div>
                      <div className="answer-text">{answer.answer}</div>
                      <div className="answer-date">
                        {new Date(answer.submittedAt).toLocaleString()}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;

