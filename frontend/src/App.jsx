
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard, ListTodo, Plus, Search,
  LogOut, CheckCircle2, Clock3, CircleDot,
  Pencil, Trash2, X, CalendarDays, Flag,
  Sparkles, ArrowRight, LockKeyhole, Mail,
  UserRound, AlertCircle
} from "lucide-react";
import api from "./services/api";

function AuthScreen({ onSuccess }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const endpoint =
        mode === "login" ? "/auth/login" : "/auth/register";

      const { data } = await api.post(endpoint, form);

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      onSuccess(data.user, data.token);
    } catch (err) {
      const validationError = err.response?.data?.errors?.[0]?.msg;
      setError(
        validationError ||
        err.response?.data?.message ||
        "Unable to connect. Check whether the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-visual">
        <div className="auth-brand">
          <div className="brand-icon"><CheckCircle2 /></div>
          <span>TaskFlow</span>
        </div>

        <div className="auth-message">
          <span className="eyebrow">YOUR WORKSPACE, SIMPLIFIED</span>
          <h1>Make every day<br />a productive one.</h1>
          <p>
            Organize your work, focus on what matters,
            and turn your plans into accomplishments.
          </p>
          <div className="auth-benefit">
            <CheckCircle2 size={18} /> One place for all your tasks
          </div>
          <div className="auth-benefit">
            <CheckCircle2 size={18} /> Stay on top of every deadline
          </div>
          <div className="auth-benefit">
            <CheckCircle2 size={18} /> Track your progress effortlessly
          </div>
        </div>

        <div className="auth-footer">Plan better. Do better. Be better.</div>
      </div>

      <div className="auth-panel">
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="mobile-brand">
            <CheckCircle2 /> TaskFlow
          </div>

          <span className="eyebrow">
            {mode === "login" ? "WELCOME BACK" : "GET STARTED"}
          </span>
          <h2>
            {mode === "login" ? "Sign in to TaskFlow" : "Create your account"}
          </h2>
          <p className="auth-subtitle">
            {mode === "login"
              ? "Enter your details to access your workspace."
              : "Create an account and organize your day."}
          </p>

          {mode === "register" && (
            <label className="field-label">
              Full name
              <div className="input-wrap">
                <UserRound size={18} />
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  minLength="2"
                  required
                />
              </div>
            </label>
          )}

          <label className="field-label">
            Email address
            <div className="input-wrap">
              <Mail size={18} />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />
            </div>
          </label>

          <label className="field-label">
            Password
            <div className="input-wrap">
              <LockKeyhole size={18} />
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="At least 8 characters"
                minLength="8"
                required
              />
            </div>
          </label>

          {error && (
            <div className="error-message">
              <AlertCircle size={17} /> {error}
            </div>
          )}

          <button className="primary-button auth-submit" disabled={loading}>
            {loading
              ? "Please wait..."
              : mode === "login" ? "Sign In" : "Create Account"}
            {!loading && <ArrowRight size={18} />}
          </button>

          <p className="auth-switch">
            {mode === "login"
              ? "Don't have an account?"
              : "Already have an account?"}
            <button
              type="button"
              onClick={() => {
                setMode(mode === "login" ? "register" : "login");
                setError("");
              }}
            >
              {mode === "login" ? "Create account" : "Sign in"}
            </button>
          </p>

          <div className="secure-note">
            <LockKeyhole size={14} /> Your account is securely protected
          </div>
        </form>
      </div>
    </div>
  );
}

function TaskModal({ task, onClose, onSave }) {
  const [form, setForm] = useState({
    title: task?.title || "",
    description: task?.description || "",
    priority: task?.priority || "Medium",
    status: task?.status || "Pending",
    dueDate: task?.dueDate
      ? new Date(task.dueDate).toISOString().slice(0, 10)
      : ""
  });

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      setError("Please enter a task title.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      await onSave({
        ...form,
        title: form.title.trim(),
        dueDate: form.dueDate || null
      });
    } catch (err) {
      setError(err.message || "Unable to save task.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay" onMouseDown={(e) => {
      if (e.target === e.currentTarget) onClose();
    }}>
      <form className="task-modal" onSubmit={handleSubmit}>
        <div className="modal-header">
          <div>
            <span className="eyebrow">
              {task ? "UPDATE YOUR WORK" : "PLAN SOMETHING NEW"}
            </span>
            <h2>{task ? "Edit task" : "Create a task"}</h2>
          </div>
          <button type="button" className="icon-button" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <label className="field-label">
          Task title *
          <input
            className="plain-input"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="What needs to be done?"
            maxLength="100"
            required
          />
        </label>

        <label className="field-label">
          Description
          <textarea
            className="plain-input"
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Add some details..."
            rows="3"
            maxLength="500"
          />
        </label>

        <div className="form-grid">
          <label className="field-label">
            Priority
            <select
              className="plain-input"
              name="priority"
              value={form.priority}
              onChange={handleChange}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </label>

          <label className="field-label">
            Status
            <select
              className="plain-input"
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </label>
        </div>

        <label className="field-label">
          Due date
          <input
            className="plain-input"
            type="date"
            name="dueDate"
            value={form.dueDate}
            onChange={handleChange}
          />
        </label>

        {error && <div className="error-message">{error}</div>}

        <div className="modal-actions">
          <button type="button" className="secondary-button" onClick={onClose}>
            Cancel
          </button>
          <button className="primary-button" disabled={saving}>
            {saving ? "Saving..." : task ? "Save Changes" : "Create Task"}
          </button>
        </div>
      </form>
    </div>
  );
}

function Dashboard({
  user,
  tasks,
  onLogout,
  onAdd,
  onEdit,
  onDelete,
  onStatusChange,
  notice
}) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === "Completed").length,
    progress: tasks.filter(t => t.status === "In Progress").length,
    pending: tasks.filter(t => t.status === "Pending").length
  };

  const completion = stats.total
    ? Math.round((stats.completed / stats.total) * 100)
    : 0;

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        (task.description || "").toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || task.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [tasks, search, filter]);

  const formatDate = (date) => {
    if (!date) return "No deadline";
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  };

  const firstName = user?.name?.split(" ")[0] || "there";

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon"><CheckCircle2 /></div>
          <span>TaskFlow</span>
        </div>

        <div className="side-section-label">WORKSPACE</div>
        <div className="side-link active">
          <LayoutDashboard size={19} /> Dashboard
        </div>
        <div className="side-link">
          <ListTodo size={19} /> My Tasks
          <span className="side-count">{tasks.length}</span>
        </div>

        <div className="sidebar-bottom">
          <div className="profile-card">
            <div className="avatar">
              {firstName.charAt(0).toUpperCase()}
            </div>
            <div className="profile-details">
              <strong>{user?.name}</strong>
              <span>{user?.email}</span>
            </div>
          </div>
          <button className="logout-button" onClick={onLogout}>
            <LogOut size={18} /> Sign out
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="topbar-label">MY WORKSPACE / OVERVIEW</span>
            <h3>Dashboard</h3>
          </div>
          <div className="topbar-right">
            <div className="today-label">
              <CalendarDays size={16} />
              {new Date().toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric"
              })}
            </div>
            <div className="top-avatar">{firstName.charAt(0).toUpperCase()}</div>
          </div>
        </header>

        <section className="content-area">
          {notice && <div className="notice-message">{notice}</div>}

          <div className="welcome-row">
            <div>
              <span className="eyebrow">YOUR PRODUCTIVITY SPACE</span>
              <h1>Good to see you, {firstName}! <span>✦</span></h1>
              <p>Let's make today count. Here's your progress at a glance.</p>
            </div>
            <button className="primary-button add-task-button" onClick={onAdd}>
              <Plus size={19} /> New Task
            </button>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-top">
                <span>Total tasks</span>
                <div className="stat-icon purple"><ListTodo /></div>
              </div>
              <strong>{stats.total}</strong>
              <small>Tasks in your workspace</small>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Completed</span>
                <div className="stat-icon green"><CheckCircle2 /></div>
              </div>
              <strong>{stats.completed}</strong>
              <small>Successfully finished</small>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>In progress</span>
                <div className="stat-icon blue"><Clock3 /></div>
              </div>
              <strong>{stats.progress}</strong>
              <small>Currently being worked on</small>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Pending</span>
                <div className="stat-icon orange"><CircleDot /></div>
              </div>
              <strong>{stats.pending}</strong>
              <small>Waiting to get started</small>
            </div>
          </div>

          <section className="progress-panel">
            <div className="progress-copy">
              <div className="progress-symbol"><Sparkles size={20} /></div>
              <div>
                <h3>Your productivity journey</h3>
                <p>Every completed task is progress worth celebrating.</p>
              </div>
            </div>
            <div className="progress-stat">
              <strong>{completion}%</strong>
              <span>Completion rate</span>
            </div>
            <div className="progress-track">
              <div style={{ width: `${completion}%` }} />
            </div>
          </section>

          <section className="tasks-section">
            <div className="tasks-heading">
              <div>
                <span className="eyebrow">STAY ORGANIZED</span>
                <h2>Your tasks <span className="task-total">{tasks.length}</span></h2>
              </div>
            </div>

            <div className="toolbar">
              <div className="search-box">
                <Search size={18} />
                <input
                  placeholder="Search your tasks..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
              <div className="filter-tabs">
                {["All", "Pending", "In Progress", "Completed"].map(item => (
                  <button
                    key={item}
                    className={filter === item ? "filter-tab selected" : "filter-tab"}
                    onClick={() => setFilter(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {filteredTasks.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon"><ListTodo size={30} /></div>
                <h3>{search || filter !== "All" ? "No matching tasks" : "Your workspace is ready!"}</h3>
                <p>
                  {search || filter !== "All"
                    ? "Try changing your search or filter."
                    : "Create your first task and start organizing your day."}
                </p>
                {!search && filter === "All" && (
                  <button className="primary-button" onClick={onAdd}>
                    <Plus size={18} /> Create your first task
                  </button>
                )}
              </div>
            ) : (
              <div className="task-grid">
                {filteredTasks.map(task => {
                  const overdue =
                    task.dueDate &&
                    new Date(task.dueDate) < new Date() &&
                    task.status !== "Completed";

                  return (
                    <article className="task-card" key={task._id}>
                      <div className="task-card-top">
                        <span className={`priority-badge ${task.priority?.toLowerCase()}`}>
                          <Flag size={13} /> {task.priority}
                        </span>
                        <div className="task-actions">
                          <button title="Edit task" onClick={() => onEdit(task)}>
                            <Pencil size={16} />
                          </button>
                          <button title="Delete task" onClick={() => onDelete(task._id)}>
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>

                      <h3>{task.title}</h3>
                      <p className="task-description">
                        {task.description || "No description added."}
                      </p>

                      <div className={`task-date ${overdue ? "overdue" : ""}`}>
                        <CalendarDays size={15} />
                        {overdue ? "Overdue · " : ""}
                        {formatDate(task.dueDate)}
                      </div>

                      <div className="task-card-footer">
                        <select
                          className={`status-select ${task.status.toLowerCase().replace(" ", "-")}`}
                          value={task.status}
                          onChange={e => onStatusChange(task, e.target.value)}
                          aria-label={`Status for ${task.title}`}
                        >
                          <option>Pending</option>
                          <option>In Progress</option>
                          <option>Completed</option>
                        </select>
                        <span className="task-owner">Personal task</span>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          <footer className="dashboard-footer">
            Made for focused days and meaningful progress. <span>TaskFlow © 2026</span>
          </footer>
        </section>
      </main>
    </div>
  );
}

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  });
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(Boolean(token));
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [notice, setNotice] = useState("");

  const logout = useCallback(() => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  setToken(null);
  setUser(null);
  setTasks([]);
  setNotice("");
}, []);


  useEffect(() => {
  if (!token) return;

  let cancelled = false;

  api.get("/tasks")
    .then(({ data }) => {
      if (!cancelled) {
        setTasks(data.tasks || []);
      }
    })
    .catch((error) => {
      if (cancelled) return;

      if (error.response?.status === 401) {
        logout();
      } else {
        setNotice(
          error.response?.data?.message || "Could not load tasks."
        );
      }
    })
    .finally(() => {
      if (!cancelled) {
        setLoading(false);
      }
    });

  return () => {
    cancelled = true;
  };
}, [token, logout]);

 const handleAuthSuccess = (loggedInUser, newToken) => {
  setLoading(true);
  setUser(loggedInUser);
  setToken(newToken);
};

  const openAddModal = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const saveTask = async (form) => {
    try {
      if (editingTask) {
        const { data } = await api.put(`/tasks/${editingTask._id}`, form);
        setTasks(current =>
          current.map(task =>
            task._id === editingTask._id ? data.task : task
          )
        );
        setNotice("Task updated successfully.");
      } else {
        const { data } = await api.post("/tasks", form);
        setTasks(current => [data.task, ...current]);
        setNotice("Task created successfully.");
      }

      setModalOpen(false);
      setEditingTask(null);
    } catch (error) {
  throw new Error(
    error.response?.data?.message || "Unable to save task.",
    { cause: error }
  );
}
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;

    try {
      await api.delete(`/tasks/${id}`);
      setTasks(current => current.filter(task => task._id !== id));
      setNotice("Task deleted successfully.");
    } catch (error) {
      setNotice(error.response?.data?.message || "Unable to delete task.");
    }
  };

  const changeStatus = async (task, status) => {
    try {
      const { data } = await api.put(`/tasks/${task._id}`, { status });
      setTasks(current =>
        current.map(item => item._id === task._id ? data.task : item)
      );
      setNotice("Task status updated.");
    } catch (error) {
      setNotice(error.response?.data?.message || "Unable to update status.");
    }
  };

  if (!token) {
    return <AuthScreen onSuccess={handleAuthSuccess} />;
  }

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-logo"><CheckCircle2 size={30} /></div>
        <p>Preparing your workspace...</p>
      </div>
    );
  }

  return (
    <>
      <Dashboard
        user={user}
        tasks={tasks}
        onLogout={logout}
        onAdd={openAddModal}
        onEdit={openEditModal}
        onDelete={deleteTask}
        onStatusChange={changeStatus}
        notice={notice}
      />

      {modalOpen && (
        <TaskModal
          key={editingTask?._id || "new-task"}
          task={editingTask}
          onClose={() => {
            setModalOpen(false);
            setEditingTask(null);
          }}
          onSave={saveTask}
        />
      )}
    </>
  );
}
