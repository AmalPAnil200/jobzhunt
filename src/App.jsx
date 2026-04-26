import React, { useState, useEffect } from 'react';
import { initialJobs } from './utils/data';
import { useLocalStorage } from './hooks/useLocalStorage';
import { exportToCSV } from './utils/exportCsv';
import Header from './components/Header';
import DashboardStats from './components/DashboardStats';
import KanbanBoard from './components/KanbanBoard';
import JobModal from './components/JobModal';
import Toast from './components/Toast';
import TopPlatforms from './components/TopPlatforms';
import AuthPage from './components/AuthPage';
import { useAuth } from './context/AuthContext';

function App() {
  const { currentUser } = useAuth();
  const storageKey = currentUser ? `jobzhunt-data-${currentUser.id}` : 'jobzhunt-data';
  const [jobs, setJobs] = useLocalStorage(storageKey, initialJobs);
  const [isDark, setIsDark] = useLocalStorage('jobz-tracker-theme', true); // default dark

  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [toast, setToast] = useState({ message: '', type: 'success' });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.body.style.background = '#0a0a1a';
    } else {
      document.documentElement.classList.remove('dark');
      document.body.style.background = '#f3f4f8';
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const handleAddJob = () => { setEditingJob(null); setIsModalOpen(true); };
  const handleEditJob = (job) => { setEditingJob(job); setIsModalOpen(true); };

  const handleSaveJob = (jobData) => {
    if (editingJob) {
      setJobs(jobs.map(j => (j.id === editingJob.id ? { ...jobData, id: editingJob.id } : j)));
      showToast('Job updated successfully ✓');
    } else {
      setJobs([...jobs, { ...jobData, id: crypto.randomUUID() }]);
      showToast('Job added to pipeline ✓');
    }
  };

  const handleDeleteJob = (id) => {
    if (window.confirm('Delete this job application?')) {
      setJobs(jobs.filter(j => j.id !== id));
      showToast('Application removed');
    }
  };

  const handleStatusChange = (jobId, newStatus) => {
    setJobs(jobs.map(j => (j.id === jobId ? { ...j, status: newStatus } : j)));
    showToast(`Moved to ${newStatus}`);
  };

  const handleExport = () => {
    exportToCSV(jobs);
    showToast('Exported to CSV ↓');
  };

  const filteredJobs = jobs.filter(job => {
    const term = searchQuery.toLowerCase();
    return (
      (job.company && job.company.toLowerCase().includes(term)) ||
      (job.role && job.role.toLowerCase().includes(term)) ||
      (job.location && job.location.toLowerCase().includes(term))
    );
  });

  if (!currentUser) {
    return <AuthPage />;
  }

  return (
    <div
      className="min-h-screen flex flex-col relative"
      style={{ zIndex: 1 }}
    >
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onAddJob={handleAddJob}
        onExport={handleExport}
        toggleTheme={toggleTheme}
        isDark={isDark}
      />

      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8 flex flex-col">
        <DashboardStats jobs={jobs} />
        <TopPlatforms jobs={jobs} />

        <div className="flex-1 overflow-hidden">
          <KanbanBoard
            jobs={filteredJobs}
            onEdit={handleEditJob}
            onDelete={handleDeleteJob}
            onStatusChange={handleStatusChange}
          />
        </div>
      </main>

      <JobModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveJob}
        job={editingJob}
      />

      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: 'success' })}
      />
    </div>
  );
}

export default App;
