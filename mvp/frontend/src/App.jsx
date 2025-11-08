import React, { useState, useEffect } from 'react';

const PlusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" style={{ height: '1.25rem', width: '1.25rem' }} viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" /></svg>;
const TrashIcon = () => <svg xmlns="http://www.w3.org/2000/svg" style={{ height: '1.25rem', width: '1.25rem' }} viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" /></svg>;
const PencilIcon = () => <svg xmlns="http://www.w3.org/2000/svg" style={{ height: '1.25rem', width: '1.25rem' }} viewBox="0 0 20 20" fill="currentColor"><path d="M13.586 3.586a2 2 0 112.828 2.828l-11.21 11.21a1 1 0 01-.44.24l-3 1a1 1 0 01-1.172-1.171l1-3a1 1 0 01.24-.44l11.21-11.21zM12 6.172L13.828 8 6 15.828 4.172 14 12 6.172zM14.5 4L16 5.5 7.5 14 6 12.5 14.5 4z" /></svg>;
const ArrowLeftIcon = () => <svg xmlns="http://www.w3.org/2000/svg" style={{ height: '1.25rem', width: '1.25rem' }} viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" /></svg>;

const mockProjectsData = [
  { id: 1, name: "Projeto Website Portfolio", description: "Desenvolver o website pessoal para exibir projetos.", date: "2025-11-30" },
  { id: 2, name: "App de Receitas", description: "Criar um app mobile para compartilhar receitas.", date: "2025-12-15" },
];
const mockTasksData = [
  { id: 101, projectId: 1, text: "Definir paleta de cores", status: "A Fazer" },
  { id: 102, projectId: 1, text: "Criar componente 'Header'", status: "Fazendo" },
  { id: 103, projectId: 1, text: "Configurar Roteamento", status: "A Fazer" },
  { id: 104, projectId: 1, text: "Página 'Sobre Mim'", status: "Feito" },
  { id: 105, projectId: 2, text: "Tela de Login", status: "Fazendo" },
  { id: 106, projectId: 2, text: "API de busca de receitas", status: "A Fazer" },
];

const styles = {
  button: {
    padding: '0.5rem 1rem',
    borderRadius: '0.375rem',
    border: 'none',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'background-color 0.3s',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
  },
  input: {
    padding: '0.75rem 1rem',
    borderRadius: '0.375rem',
    border: '1px solid #4b5563',
    backgroundColor: '#374151',
    color: 'white',
    width: '100%',
    boxSizing: 'border-box',
  },
  
  loginPage: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    backgroundColor: '#111827',
    color: 'white',
  },
  loginBox: {
    width: '100%',
    maxWidth: '28rem',
    padding: '2rem',
    backgroundColor: '#1f2937',
    borderRadius: '0.5rem',
    border: '1px solid #374151',
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  },
  
  header: {
    backgroundColor: '#1f2937',
    padding: '1rem',
    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  },
  headerContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  projectGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '1.5rem',
  },
  projectCard: {
    backgroundColor: '#1f2937',
    padding: '1.5rem',
    borderRadius: '0.5rem',
    border: '1px solid #374151',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  
  kanbanGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '1.5rem',
  },
  kanbanColumn: {
    backgroundColor: '#1f2937',
    padding: '1rem',
    borderRadius: '0.5rem',
    border: '1px solid #374151',
  },
  taskCard: {
    backgroundColor: '#374151',
    padding: '1rem',
    borderRadius: '0.375rem',
    marginBottom: '0.75rem',
    border: '1px solid #4b5563',
  },
  taskCardActions: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '0.75rem',
  }
};

function LoginPage({ onLogin, error }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(username, password);
  };

  return (
    <div style={styles.loginPage}>
      <div style={styles.loginBox}>
        <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold', textAlign: 'center', color: '#818cf8', marginBottom: '1.5rem' }}>Dev Planner</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', color: '#d1d5db', fontSize: '0.875rem', fontWeight: 'bold', marginBottom: '0.5rem' }} htmlFor="username">
              Login
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="login: adm"
              style={styles.input}
            />
          </div>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', color: '#d1d5db', fontSize: '0.875rem', fontWeight: 'bold', marginBottom: '0.5rem' }} htmlFor="password">
              Senha
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="senha: 123"
              style={styles.input}
            />
          </div>
          {error && <p style={{ color: '#f87171', fontSize: '0.75rem', marginBottom: '1rem' }}>{error}</p>}
          <button
            type="submit"
            style={{ ...styles.button, width: '100%', backgroundColor: '#4f46e5', color: 'white' }}
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}

function ProjectsPage({ projects, setPage, setCurrentProjectId, setProjectToEdit, onDeleteProject }) {
  return (
    <div className="container" style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold' }}>Meus Projetos</h1>
        <button
          onClick={() => {
            setProjectToEdit(null);
            setPage('projectForm');
          }}
          style={{ ...styles.button, backgroundColor: '#4f46e5', color: 'white' }}
        >
          <PlusIcon /> <span>Criar Novo Projeto</span>
        </button>
      </div>
      <div style={styles.projectGrid}>
        {projects.map((project) => (
          <div key={project.id} style={styles.projectCard}>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#a5b4fc', marginBottom: '0.5rem' }}>{project.name}</h2>
              <p style={{ color: '#9ca3af', marginBottom: '0.5rem' }}>{project.description}</p>
              <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '1rem' }}>Data: {project.date}</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <button
                onClick={() => {
                  setCurrentProjectId(project.id);
                  setPage('kanban');
                }}
                style={{ ...styles.button, backgroundColor: '#16a34a', color: 'white' }}
              >
                Entrar
              </button>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  onClick={() => {
                    setProjectToEdit(project);
                    setPage('projectForm');
                  }}
                  style={{ ...styles.button, backgroundColor: '#eab308', color: 'white', flex: 1 }}
                >
                  <PencilIcon /> <span>Editar</span>
                </button>
                <button
                  onClick={() => onDeleteProject(project.id)}
                  style={{ ...styles.button, backgroundColor: '#dc2626', color: 'white', flex: 1 }}
                >
                  <TrashIcon /> <span>Excluir</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectFormPage({ projectToEdit, onSave, onCancel }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');

  useEffect(() => {
    if (projectToEdit) {
      setName(projectToEdit.name);
      setDescription(projectToEdit.description);
      setDate(projectToEdit.date);
    } else {
      setName('');
      setDescription('');
      setDate('');
    }
  }, [projectToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      id: projectToEdit ? projectToEdit.id : Date.now(),
      name,
      description,
      date,
    });
  };

  return (
    <div className="container" style={{ padding: '2rem' }}>
      <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>
        {projectToEdit ? "Editar Projeto" : "Criar Novo Projeto"}
      </h1>
      <form onSubmit={handleSubmit} style={{ maxWidth: '32rem', margin: 'auto', backgroundColor: '#1f2937', padding: '2rem', borderRadius: '0.5rem', border: '1px solid #374151' }}>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', color: '#d1d5db', fontSize: '0.875rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
            Nome do Projeto
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
            required
          />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', color: '#d1d5db', fontSize: '0.875rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
            Descrição
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{ ...styles.input, height: '6rem' }}
            required
          />
        </div>
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', color: '#d1d5db', fontSize: '0.875rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
            Data
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={{...styles.input, colorScheme: 'dark'}}
            required
          />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <button
            type="button"
            onClick={onCancel}
            style={{ ...styles.button, backgroundColor: '#4b5563', color: 'white' }}
          >
            Cancelar
          </button>
          <button
            type="submit"
            style={{ ...styles.button, backgroundColor: '#4f46e5', color: 'white' }}
          >
            Salvar
          </button>
        </div>
      </form>
    </div>
  );
}

function TaskCard({ task, onMoveTask, onDeleteTask }) {
  const statuses = ["A Fazer", "Fazendo", "Feito"];
  const availableMoves = statuses.filter(s => s !== task.status);

  return (
    <div style={styles.taskCard}>
      <p>{task.text}</p>
      <div style={styles.taskCardActions}>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {availableMoves.map(status => (
            <button
              key={status}
              onClick={() => onMoveTask(task.id, status)}
              style={{ ...styles.button, backgroundColor: '#4f46e5', color: 'white', fontSize: '0.75rem', padding: '0.25rem 0.5rem' }}
            >
              Mover para {status}
            </button>
          ))}
        </div>
        <button
          onClick={() => onDeleteTask(task.id)}
          style={{ background: 'none', border: 'none', color: '#f87171', cursor: 'pointer' }}
        >
          <TrashIcon />
        </button>
      </div>
    </div>
  );
}

function KanbanPage({ projectId, projects, tasks, setPage, onAddTask, onMoveTask, onDeleteTask }) {
  const [newTaskText, setNewTaskText] = useState('');
  
  const project = projects.find(p => p.id === projectId);
  if (!project) return <div>Projeto não encontrado.</div>;

  const projectTasks = tasks.filter(task => task.projectId === projectId);
  const tasksAFazer = projectTasks.filter(task => task.status === 'A Fazer');
  const tasksFazendo = projectTasks.filter(task => task.status === 'Fazendo');
  const tasksFeito = projectTasks.filter(task => task.status === 'Feito');

  const handleAddTaskSubmit = (e) => {
    e.preventDefault();
    if (newTaskText.trim()) {
      onAddTask(newTaskText, projectId);
      setNewTaskText('');
    }
  };

  return (
    <div className="container" style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <button
            onClick={() => setPage('projects')}
            style={{ background: 'none', border: 'none', color: '#818cf8', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem', marginBottom: '0.5rem' }}
          >
            <ArrowLeftIcon />
            <span>Voltar aos Projetos</span>
          </button>
          <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold' }}>{project.name}</h1>
        </div>
        <form onSubmit={handleAddTaskSubmit} style={{ display: 'flex', gap: '0.5rem' }}>
          <input
            type="text"
            value={newTaskText}
            onChange={(e) => setNewTaskText(e.target.value)}
            placeholder="Nova tarefa..."
            style={{...styles.input, width: 'auto'}}
          />
          <button
            type="submit"
            style={{ ...styles.button, backgroundColor: '#4f46e5', color: 'white' }}
          >
            <PlusIcon /> <span>Add Tarefa</span>
          </button>
        </form>
      </div>
      
      {}
      <div style={styles.kanbanGrid}>
        {}
        <div style={styles.kanbanColumn}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#f87171', marginBottom: '1rem' }}>A Fazer ({tasksAFazer.length})</h2>
          <div>
            {tasksAFazer.map(task => (
              <TaskCard key={task.id} task={task} onMoveTask={onMoveTask} onDeleteTask={onDeleteTask} />
            ))}
          </div>
        </div>
        
        {}
        <div style={styles.kanbanColumn}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#facc15', marginBottom: '1rem' }}>Fazendo ({tasksFazendo.length})</h2>
          <div>
            {tasksFazendo.map(task => (
              <TaskCard key={task.id} task={task} onMoveTask={onMoveTask} onDeleteTask={onDeleteTask} />
            ))}
          </div>
        </div>
        
        {}
        <div style={styles.kanbanColumn}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#4ade80', marginBottom: '1rem' }}>Feito ({tasksFeito.length})</h2>
          <div>
            {tasksFeito.map(task => (
              <TaskCard key={task.id} task={task} onMoveTask={onMoveTask} onDeleteTask={onDeleteTask} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [page, setPage] = useState('login');
  const [loginError, setLoginError] = useState('');

  const [projects, setProjects] = useState(mockProjectsData);
  const [tasks, setTasks] = useState(mockTasksData);

  const [currentProjectId, setCurrentProjectId] = useState(null);
  const [projectToEdit, setProjectToEdit] = useState(null);

  const handleLogin = (username, password) => {
    if (username === 'adm' && password === '123') {
      setIsLoggedIn(true);
      setPage('projects');
      setLoginError('');
    } else {
      setLoginError('Login ou senha inválidos.');
    }
  };

  const handleSaveProject = (projectData) => {
    const isEditing = projects.some(p => p.id === projectData.id);
    if (isEditing) {
      setProjects(projects.map(p => (p.id === projectData.id ? projectData : p)));
    } else {
      setProjects([...projects, projectData]);
    }
    setPage('projects');
    setProjectToEdit(null);
  };

  const handleDeleteProject = (projectId) => {
    setProjects(projects.filter(p => p.id !== projectId));
    setTasks(tasks.filter(t => t.projectId !== projectId));
  };

  const handleAddTask = (taskText, projectId) => {
    const newTask = {
      id: Date.now(),
      projectId: projectId,
      text: taskText,
      status: 'A Fazer',
    };
    setTasks([...tasks, newTask]);
  };

  const handleMoveTask = (taskId, newStatus) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, status: newStatus } : task
    ));
  };

  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const renderPage = () => {
    if (!isLoggedIn) {
      return <LoginPage onLogin={handleLogin} error={loginError} />;
    }
    
    return (
      <div>
        <header style={styles.header}>
          <div className="container" style={styles.headerContent}>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#818cf8' }}>Dev Planner</h1>
            <button
              onClick={() => {
                setIsLoggedIn(false);
                setPage('login');
              }}
              style={{ ...styles.button, backgroundColor: '#dc2626', color: 'white' }}
            >
              Sair
            </button>
          </div>
        </header>

        <main>
          {page === 'projects' && (
            <ProjectsPage
              projects={projects}
              setPage={setPage}
              setCurrentProjectId={setCurrentProjectId}
              setProjectToEdit={setProjectToEdit}
              onDeleteProject={handleDeleteProject}
            />
          )}
          {page === 'projectForm' && (
            <ProjectFormPage
              projectToEdit={projectToEdit}
              onSave={handleSaveProject}
              onCancel={() => setPage('projects')}
            />
          )}
          {page === 'kanban' && (
            <KanbanPage
              projectId={currentProjectId}
              projects={projects}
              tasks={tasks}
              setPage={setPage}
              onAddTask={handleAddTask}
              onMoveTask={handleMoveTask}
              onDeleteTask={handleDeleteTask}
            />
          )}
        </main>
      </div>
    );
  };

  return renderPage();
}