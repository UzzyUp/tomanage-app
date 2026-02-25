import { useState, useEffect } from 'react';

const useTasks = () => {
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem('to-manage-tasks');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('to-manage-tasks', JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (task) => {
        setTasks(prev => [...prev, task]);
    };

    const updateTask = (updatedTask) => {
        setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t));
    };

    const deleteTask = (taskId) => {
        setTasks(prev => prev.filter(t => t.id !== taskId));
    };

    const updateTaskStatus = (taskId, status) => {
        setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status } : t));
    };

    return {
        tasks,
        addTask,
        updateTask,
        deleteTask,
        updateTaskStatus
    };
};

export default useTasks;
