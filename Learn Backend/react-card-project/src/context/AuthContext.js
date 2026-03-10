import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [answers, setAnswers] = useState([]);

  // Initialize users in localStorage
  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem('users')) || [];
    const storedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    const storedAnswers = JSON.parse(localStorage.getItem('answers')) || [];

    if (storedUsers.length === 0) {
      const defaultUsers = [
        { id: 1, username: 'admin', email: 'admin@iconic.com', password: 'admin123', role: 'admin', name: 'System Administrator' },
        { id: 2, username: 'john_doe', email: 'john@iconic.com', password: 'user123', role: 'user', name: 'John Doe' },
        { id: 3, username: 'jane_smith', email: 'jane@iconic.com', password: 'user123', role: 'user', name: 'Jane Smith' },
        { id: 4, username: 'mike_johnson', email: 'mike@iconic.com', password: 'user123', role: 'user', name: 'Mike Johnson' },
        { id: 5, username: 'sarah_williams', email: 'sarah@iconic.com', password: 'user123', role: 'user', name: 'Sarah Williams' }
      ];
      localStorage.setItem('users', JSON.stringify(defaultUsers));
      setUsers(defaultUsers);
    } else {
      setUsers(storedUsers);
    }

    if (storedTasks.length === 0) {
      localStorage.setItem('tasks', JSON.stringify([]));
    } else {
      setTasks(storedTasks);
    }

    if (storedAnswers.length === 0) {
      localStorage.setItem('answers', JSON.stringify([]));
    } else {
      setAnswers(storedAnswers);
    }

    // Check for logged in user
    const loggedInUser = JSON.parse(localStorage.getItem('currentUser'));
    if (loggedInUser) {
      setCurrentUser(loggedInUser);
    }
  }, []);

  // Save users to localStorage whenever they change
  useEffect(() => {
    if (users.length > 0) {
      localStorage.setItem('users', JSON.stringify(users));
    }
  }, [users]);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Save answers to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('answers', JSON.stringify(answers));
  }, [answers]);

  // Login function
  const login = (username, password) => {
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      setCurrentUser(user);
      return { success: true, user };
    }
    return { success: false, message: 'Invalid credentials' };
  };

  // Signup function
  const signup = (userData) => {
    const existingUser = users.find(u => u.username === userData.username || u.email === userData.email);
    if (existingUser) {
      return { success: false, message: 'Username or email already exists' };
    }
    const newUser = { ...userData, id: Date.now(), role: 'user' };
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    return { success: true, user: newUser };
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
  };

  // Add task function
  const addTask = (taskData) => {
    const newTask = { ...taskData, id: Date.now(), createdAt: new Date().toISOString() };
    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);
    return newTask;
  };

  // Submit answer function
  const submitAnswer = (answerData) => {
    const newAnswer = { ...answerData, id: Date.now(), submittedAt: new Date().toISOString() };
    const updatedAnswers = [...answers, newAnswer];
    setAnswers(updatedAnswers);
    return newAnswer;
  };

  // Get tasks for a specific user
  const getUserTasks = (userId) => {
    return tasks.filter(task => task.assignedTo.includes(userId));
  };

  // Get answers for a specific task
  const getTaskAnswers = (taskId) => {
    return answers.filter(answer => answer.taskId === taskId);
  };

  // Get all user answers
  const getAllAnswers = () => {
    return answers;
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      users,
      tasks,
      answers,
      login,
      logout,
      signup,
      addTask,
      submitAnswer,
      getUserTasks,
      getTaskAnswers,
      getAllAnswers
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;

