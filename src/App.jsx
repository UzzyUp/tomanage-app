import React, { useState } from 'react'
import useTasks from './hooks/useTasks'
import TaskForm from './components/tasks/TaskForm'
import TaskItem from './components/tasks/TaskItem'
import Dashboard from './components/dashboard/Dashboard'
import MonthlyResults from './components/reports/MonthlyResults'
import Button from './components/common/Button'
import Toast from './components/common/Toast'
import { CheckSquare, BarChart3, LineChart } from 'lucide-react'

function App() {
  const [activeTab, setActiveTab] = useState('tasks')
  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [toast, setToast] = useState(null)

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
  };

  const { tasks, addTask, updateTask, deleteTask, updateTaskStatus } = useTasks()
  const notifiedRef = React.useRef(new Set());

  // Deadline Monitoring System
  React.useEffect(() => {
    const checkDeadlines = () => {
      const now = new Date().getTime();

      tasks.forEach(task => {
        // Checking pending or postponed tasks
        if (task.status === 'pending' || task.status === 'postponed') {
          const deadlineDate = new Date(task.deadline).getTime();

          if (now >= deadlineDate && !notifiedRef.current.has(task.id)) {
            // Immediate mark to prevent duplicates
            notifiedRef.current.add(task.id);

            // In-App Notification (Always works)
            showToast(`⏰ Tarea Vencida: "${task.title}"`, 'error');

            // Trigger System Notification (Bonus)
            if ('Notification' in window && Notification.permission === 'granted') {
              new Notification('⚠️ Tareas Vencida', {
                body: `¡Atención! El plazo para "${task.title}" ha expirado.`,
                icon: '/vite.svg'
              });
            }

            // Sync with backend/state
            updateTaskStatus(task.id, 'incomplete');
          }
        }
      });
    };

    const interval = setInterval(checkDeadlines, 5000); // More frequent checks
    checkDeadlines();

    return () => clearInterval(interval);
  }, [tasks, updateTaskStatus]);

  const handleFormSubmit = (task) => {
    if (editingTask) {
      updateTask(task)
    } else {
      addTask(task)
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('Tarea Iniciada', { body: `Has comenzado: ${task.title}` });
      } else {
        showToast(`🔔 Notificación: Tarea "${task.title}" iniciada!`, 'info');
      }
    }
    setShowForm(false)
    setEditingTask(null)
  }

  const handleStatusChange = (taskId, status) => {
    updateTaskStatus(taskId, status)
    if (status === 'completed') {
      const task = tasks.find(t => t.id === taskId);
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('Tarea Finalizada', { body: `¡Felicidades! Completaste: ${task?.title}` });
      } else {
        showToast(`🎉 ¡Felicidades! Has finalizado la tarea "${task?.title}"`, 'success');
      }
    }
  }

  const handleEdit = (task) => {
    setEditingTask(task)
    setShowForm(true)
  }

  React.useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  // Filter out completed tasks for the main list
  const activeTasks = tasks.filter(t => t.status !== 'completed');

  return (
    <div className="app-container flex flex-col h-full">
      {/* Header */}
      <header className="p-4 flex justify-between items-center glass header-z">
        <h1 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--primary)' }}>ToManage</h1>
        <div className="user-profile">
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.8rem',
            fontWeight: 'bold'
          }}>U</div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-4 content-area">
        {activeTab === 'tasks' && (
          <section className="mb-20">
            <div className="flex justify-between items-center mb-6">
              <h2 style={{ fontSize: '1.5rem' }}>Mis Tareas</h2>
              <Button
                variant="fab"
                onClick={() => setShowForm(true)}
                style={{ scale: '0.9' }}
              >
                <span>+</span> Nueva
              </Button>
            </div>

            {showForm && (
              <div className="form-overlay" onClick={(e) => {
                if (e.target === e.currentTarget) { setShowForm(false); setEditingTask(null); }
              }}>
                <TaskForm
                  onSubmit={handleFormSubmit}
                  initialData={editingTask}
                  onCancel={() => { setShowForm(false); setEditingTask(null); }}
                />
              </div>
            )}

            <div className="task-list">
              {activeTasks.length === 0 ? (
                <div style={{ textAlign: 'center', marginTop: '3rem', color: 'var(--text-secondary)' }}>
                  <p style={{ fontSize: '3rem' }}>📋</p>
                  <p>No hay tareas pendientes. ¡Buen trabajo!</p>
                </div>
              ) : (
                activeTasks.map(task => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onEdit={handleEdit}
                    onDelete={deleteTask}
                    onStatusChange={handleStatusChange}
                  />
                ))
              )}
            </div>
          </section>
        )}

        {activeTab === 'dashboard' && (
          <section className="mb-20">
            <Dashboard tasks={tasks} />
          </section>
        )}

        {activeTab === 'results' && (
          <section className="mb-20">
            <MonthlyResults tasks={tasks} />
          </section>
        )}
      </main>

      {/* Centered Navigation Bar */}
      <nav className="nav-bar glass">
        <div className="flex justify-center gap-8 p-3 items-center" style={{ maxWidth: '400px', margin: '0 auto' }}>
          <button
            className={`nav-item ${activeTab === 'tasks' ? 'active' : ''}`}
            onClick={() => setActiveTab('tasks')}
          >
            <span className="icon"><CheckSquare size={20} /></span>
            <span className="label">Tareas</span>
          </button>
          <button
            className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <span className="icon"><BarChart3 size={20} /></span>
            <span className="label">Resumen</span>
          </button>
          <button
            className={`nav-item ${activeTab === 'results' ? 'active' : ''}`}
            onClick={() => setActiveTab('results')}
          >
            <span className="icon"><LineChart size={20} /></span>
            <span className="label">Resultados</span>
          </button>
        </div>
      </nav>

      <style jsx>{`
        .app-container {
          max-width: 500px;
          margin: 0 auto;
          background: var(--bg-main);
          box-shadow: 0 0 50px rgba(0,0,0,0.5);
          position: relative;
          min-height: 100vh;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .header-z { z-index: 60; }
        
        .content-area {
          scrollbar-width: none; /* Hide for mobile feel */
          padding-bottom: 100px; /* Space for the fixed nav bar */
        }
        .content-area::-webkit-scrollbar { display: none; }

        .nav-bar {
          position: fixed;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 100%;
          max-width: 500px;
          padding-bottom: constant(safe-area-inset-bottom);
          padding-bottom: env(safe-area-inset-bottom);
          z-index: 100;
          border-top: 1px solid var(--glass-border);
        }

        .nav-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          background: none;
          border: none;
          cursor: pointer;
          color: var(--text-secondary);
          transition: all 0.3s ease;
          padding: 8px 12px;
          border-radius: var(--radius-md);
          min-width: 80px;
        }

        .nav-item.active {
          color: var(--primary);
          background: rgba(99, 102, 241, 0.1);
        }

        .icon { font-size: 1.4rem; }
        .label { font-size: 0.7rem; font-weight: 600; }

        .form-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 23, 42, 0.95);
          backdrop-filter: blur(12px);
          z-index: 200;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        
        @media (max-width: 500px) {
          .app-container { max-width: 100%; }
          .nav-bar { max-width: 100%; }
      `}</style>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  )
}

export default App
