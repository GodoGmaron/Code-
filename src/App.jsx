import { useState, useEffect } from 'react';
import ProjectList from './components/ProjectList';
import ProjectDetail from './components/ProjectDetail';
import ProjectForm from './components/ProjectForm';

const API_URL = 'http://localhost:3001/projects';

function App() {
  const [projects, setProjects] = useState([]);
  const [currentView, setCurrentView] = useState('list'); // 'list', 'detail', 'form'
  const [selectedProject, setSelectedProject] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      // Sort by updatedAt desc
      data.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
      setProjects(data);
    } catch (error) {
      console.error('Failed to fetch projects', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectProject = (project) => {
    setSelectedProject(project);
    setCurrentView('detail');
  };

  const handleCreateNew = () => {
    setSelectedProject(null);
    setCurrentView('form');
  };

  const handleEdit = (project) => {
    setSelectedProject(project);
    setCurrentView('form');
  };

  const handleDelete = async (id) => {
    if (!window.confirm('本当に削除しますか？\nこの操作は取り消せません。')) return;

    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      await fetchProjects();
      setCurrentView('list');
    } catch (error) {
      console.error('Failed to delete', error);
    }
  };

  const handleSave = async (projectData) => {
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(projectData),
      });
      if (!res.ok) throw new Error('Server error');

      await fetchProjects();
      setCurrentView('list');
      alert('保存しました！');
    } catch (error) {
      console.error('Failed to save', error);
      alert(`保存に失敗しました。\nエラー内容: ${error.message}\n\nサーバー(ポート3001)が起動しているか確認してください。`);
    }
  };

  return (
    <div className="app-container">
      {currentView === 'list' && (
        <>
          <header className="app-header flex justify-between items-center animate-fade-in">
            <div>
              <h1>Code保管庫</h1>
              <p className="text-muted">日々のコードを、わかりやすく整理・保存。</p>
            </div>
            <button className="primary" onClick={handleCreateNew}>+ 新規プロジェクト作成</button>
          </header>

          <main className="animate-fade-in">
            <ProjectList
              projects={projects}
              onSelect={handleSelectProject}
              loading={loading}
            />
          </main>
        </>
      )}

      {currentView === 'detail' && selectedProject && (
        <main className="animate-fade-in">
          <ProjectDetail
            project={selectedProject}
            onBack={() => setCurrentView('list')}
            onEdit={() => handleEdit(selectedProject)}
            onDelete={() => handleDelete(selectedProject.id)}
          />
        </main>
      )}

      {currentView === 'form' && (
        <main className="animate-fade-in">
          <ProjectForm
            project={selectedProject}
            onCancel={() => setCurrentView('list')}
            onSave={handleSave}
          />
        </main>
      )}
    </div>
  );
}

export default App;
