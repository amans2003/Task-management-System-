import React, { useState, useContext } from 'react';
import AuthContext from '../context/AuthContext';
import './Dashboard.css';

function UserDashboard() {
  const { currentUser, tasks, submitAnswer, getAllAnswers, logout } = useContext(AuthContext);
  const [selectedTask, setSelectedTask] = useState(null);
  const [answer, setAnswer] = useState('');
  const [submittedAnswers, setSubmittedAnswers] = useState({});

  // Get tasks assigned to current user
  const userTasks = tasks.filter(task => task.assignedTo.includes(currentUser.id));
  
  // Get all answers
  const allAnswers = getAllAnswers();
  
  // Get user's submitted answers
  const userAnswers = allAnswers.filter(a => a.userId === currentUser.id);

  const handleSubmitAnswer = (e) => {
    e.preventDefault();
    if (answer.trim()) {
      submitAnswer({
        taskId: selectedTask.id,
        userId: currentUser.id,
        answer: answer.trim()
      });
      setSubmittedAnswers({
        ...submittedAnswers,
        [selectedTask.id]: answer.trim()
      });
      setAnswer('');
      setSelectedTask(null);
    }
  };

  const isTaskAnswered = (taskId) => {
    return userAnswers.some(a => a.taskId === taskId) || submittedAnswers[taskId];
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>User Dashboard</h1>
        <div className="dashboard-user">
          <span>Welcome, {currentUser.name}</span>
          <button onClick={logout} className="logout-btn">Logout</button>
        </div>
      </div>

      <div className="user-content">
        <div className="user-info-card">
          <div className="user-avatar-large">{currentUser.name.charAt(0)}</div>
          <div className="user-info-details">
            <h3>{currentUser.name}</h3>
            <p>@{currentUser.username}</p>
            <p>{currentUser.email}</p>
          </div>
        </div>

        <div className="my-tasks-section">
          <h2>My Tasks</h2>
          {userTasks.length === 0 ? (
            <p className="no-data">No tasks assigned to you yet.</p>
          ) : (
            <div className="tasks-grid">
              {userTasks.map(task => {
                const isAnswered = isTaskAnswered(task.id);
                const taskAnswer = userAnswers.find(a => a.taskId === task.id);
                
                return (
                  <div key={task.id} className={`task-item ${isAnswered ? 'answered' : ''}`}>
                    <div className="task-header">
                      <h4>{task.title}</h4>
                      {isAnswered && <span className="status-badge answered">Answered</span>}
                    </div>
                    <p className="task-description">{task.description}</p>
                    <div className="task-meta">
                      Created: {new Date(task.createdAt).toLocaleDateString()}
                    </div>
                    
                    {isAnswered ? (
                      <div className="submitted-answer">
                        <strong>Your Answer:</strong>
                        <p>{taskAnswer?.answer || submittedAnswers[task.id]}</p>
                        <span className="submit-date">
                          Submitted: {new Date(taskAnswer?.submittedAt).toLocaleString()}
                        </span>
                      </div>
                    ) : (
                      <button 
                        className="answer-btn"
                        onClick={() => setSelectedTask(task)}
                      >
                        Answer Task
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="all-answers-section">
          <h2>My Submission History</h2>
          {userAnswers.length === 0 ? (
            <p className="no-data">No submissions yet.</p>
          ) : (
            <div className="answers-history">
              {userAnswers.map(answer => {
                const task = tasks.find(t => t.id === answer.taskId);
                return (
                  <div key={answer.id} className="history-item">
                    <div className="history-task">{task?.title}</div>
                    <div className="history-answer">{answer.answer}</div>
                    <div className="history-date">
                      {new Date(answer.submittedAt).toLocaleString()}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {selectedTask && (
        <div className="modal-overlay" onClick={() => setSelectedTask(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{selectedTask.title}</h3>
              <button onClick={() => setSelectedTask(null)} className="close-btn">&times;</button>
            </div>
            <div className="modal-content">
              <p className="modal-description">{selectedTask.description}</p>
              <form onSubmit={handleSubmitAnswer}>
                <div className="form-group">
                  <label>Your Answer</label>
                  <textarea
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    placeholder="Write your answer here..."
                    rows="5"
                    required
                  />
                </div>
                <div className="modal-actions">
                  <button type="button" onClick={() => setSelectedTask(null)} className="cancel-btn">
                    Cancel
                  </button>
                  <button type="submit" className="submit-btn">
                    Submit Answer
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserDashboard;

