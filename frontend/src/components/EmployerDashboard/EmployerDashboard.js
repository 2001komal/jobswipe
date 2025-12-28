import React from 'react';
import { Link } from "react-router-dom";
import styles from './EmployerDashboard.module.css';
import Footer from '../Footer/Footer';
import { 
  Briefcase, Users, BarChart2, Zap, 
  PlusCircle, Edit, Eye, CheckCircle, Clock,  TrendingUp, 
  ArrowRight, Search, List, Trash2
} from 'lucide-react';
import { getEmployerDashboard, createJobPosting, updateJobPosting, deleteJobPosting } from '../../services/employerService';

// Analytic Card Component with dynamic icon and color
const AnalyticCard = ({ title, value, icon: Icon, colorClass, footer }) => (
  <div className={`${styles.card} ${styles.analyticCard}`}>
    <div className={`${styles.analyticIcon} ${styles[colorClass]}`}>
      <Icon size={20} strokeWidth={2.5} />
    </div>
    <p className={styles.analyticTitle}>{title}</p>
    <h4 className={styles.analyticValue}>{value}</h4>
    {footer && <p style={{marginTop: '0.5rem', fontSize: '0.875rem', color: '#0e0e0fff'}}>{footer}</p>}
  </div>
);

// Job Card Component with action buttons
const JobManagementCard = ({ job, onEdit, onDelete, onViewApplicants }) => {
  const statusClass = job.status === "Active" ? styles.jobStatusActive : styles.jobStatusPaused;
  const statusIcon = job.status === "Active" ? CheckCircle : Clock;

  return (
    <div className={`${styles.card} ${styles.jobCard}`} style={{padding: '1.5rem', marginBottom: '1rem'}}>
      <div className="flex justify-between items-start">
        <h3 className={styles.jobCardTitle}>{job.title}</h3>
        <span className={`${styles.jobStatus} ${statusClass}`}>
          {/* Using a span for icon and text inside the status chip */}
          <statusIcon size={12} style={{marginRight: '0.25rem'}} />
          {job.status}
        </span>
      </div>

      <div className={styles.jobDetails}>
        <p className={styles.jobDetailItem}><Users size={14}/> {job.applicants} Applicants</p>
        <p className={styles.jobDetailItem}><Eye size={14}/> {job.views} Views</p>
        <p className={styles.jobDetailItem}><Clock size={14}/> Published {job.published}</p>
      </div>

      <div className={styles.jobCardFooter}>
        <a href="#" className={styles.btnPrimary} style={{flex: 1, marginRight: '1rem'}} onClick={onViewApplicants}>
          <List size={18} />
          View Applicants
        </a>
        <button className={`${styles.btn} ${styles.btnSecondary}`} title="Edit Job" onClick={onEdit}>
          <Edit size={20} />
        </button>
        <button className={`${styles.btn} ${styles.btnDelete}`} title="Delete Job" onClick={onDelete}>
          <Trash2 size={20} />
        </button>
      </div>
    </div>
  );
};

// Candidate Card with Vibe Match and Status Chip
const CandidateCard = ({ candidate }) => {
  let statusChipClass = styles.statusViewed;
  let statusIcon = Search;

  if (candidate.status.includes("Interview")) {
    statusChipClass = styles.statusInterview;
    statusIcon = Clock;
  } else if (candidate.status.includes("Shortlisted")) {
    statusChipClass = styles.statusShortlisted;
    statusIcon = CheckCircle;
  } else if (candidate.status.includes("New")) {
    statusChipClass = styles.statusNew;
    statusIcon = Zap;
  }

  return (
    <div className={styles.candidateCard}>
      <div className={styles.candidateInfo}>
        <div className={styles.candidateAvatar}>
          {candidate.name.charAt(0)}
          <div className={styles.vibeBadge}>{candidate.vibeMatch}%</div>
        </div>
        <div className={styles.candidateDetails}>
          <h4 className={styles.candidateName}>{candidate.name}</h4>
          <p className={styles.candidateTitle}>{candidate.title}</p>
        </div>
      </div>
      
      <div className="flex flex-col items-end gap-2">
        <span className={`${styles.statusChip} ${statusChipClass}`}>
          <statusIcon size={12} />
          {candidate.status.toUpperCase()}
        </span>
        <div className="text-xs font-semibold text-gray-500 flex items-center gap-1">
          <TrendingUp size={14} />
          {candidate.points} Pts
        </div>
      </div>
    </div>
  );
};

const EmployerDashboard = () => {
  const [data, setData] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  // Job posting form state (FIXED - removed applicants and views)
  const [showAddJob, setShowAddJob] = React.useState(false);
  const [newJob, setNewJob] = React.useState({ 
    title: '', 
    description: '', 
    status: 'Active', 
    published: 'Just now' 
  });
  const [editingJobId, setEditingJobId] = React.useState(null);
  const [editJob, setEditJob] = React.useState({});

  const fetchData = React.useCallback(async () => {
    setLoading(true);
    try {
      const res = await getEmployerDashboard();
      setData(res);
      setError(null);
    } catch (err) {
      console.error(err);
      setError('Failed to load employer data');
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    let mounted = true;
    fetchData();
    return () => { mounted = false; };
  }, [fetchData]);

  // Job posting CRUD handlers (fixed)
  const handleCreateJob = async (job) => {
    try {
      await createJobPosting(job);
      await fetchData();
      setShowAddJob(false);
      setNewJob({ title: '', description: '', status: 'Active', published: 'Just now' });
    } catch (err) {
      console.error(err);
      alert('Failed to create job posting');
    }
  };

  const handleUpdateJob = async (id, job) => {
    try {
      await updateJobPosting(id, job);
      await fetchData();
      setEditingJobId(null);
      setEditJob({});
    } catch (err) {
      console.error(err);
      alert('Failed to update job posting');
    }
  };

  const handleDeleteJob = async (id) => {
    try {
      await deleteJobPosting(id);
      await fetchData();
    } catch (err) {
      console.error(err);
      alert('Failed to delete job posting');
    }
  };

  const startEdit = (job) => {
    setEditingJobId(job.id);
    setEditJob({ ...job });
  };

  const cancelEdit = () => {
    setEditingJobId(null);
    setEditJob({});
  };

  if (loading) return <div className={styles.dashboardContainer}><div>Loading...</div></div>;
  if (error) return <div className={styles.dashboardContainer}><div style={{ color: 'red' }}>{error}</div></div>;

  const employer = data || {};
  const jobPosts = employer.jobPosts || [];
  const candidates = employer.candidates || [];
  const analytics = employer.analytics || {};

  return (
    <div className={styles.dashboardContainer}>
      {/* Header with Logo and New Job Button */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <Link to="/dashboard" className={styles.headerTitle}>
            <span>Job</span>Vibes
          </Link>
          <a href="#" className={styles.btnPrimary} style={{fontSize: '0.875rem', padding: '0.5rem 1rem'}} onClick={() => setShowAddJob(true)}>
            <PlusCircle size={20} />
            Post New Job
          </a>
        </div>
      </header>

      <main className={styles.mainContent}>
        <h1 className={styles.greetingTitle}>Hello, {employer.name || 'Employer'}!</h1>
        <p className={styles.greetingSub}>Welcome to your <strong>{employer.company || ''}</strong> Dashboard. Let's find your next hire.</p>

        {/* --- Analytics Section --- */}
        <div className={styles.gridContainer} style={{marginBottom: '3rem'}}>
          <AnalyticCard title="Total Active Jobs" value={analytics.totalJobs ?? 0} icon={Briefcase} colorClass="indigo" />
          <AnalyticCard title="Total Applications" value={analytics.applicationsReceived ?? 0} icon={Users} colorClass="green" footer="Viewed: 85%" />
          <AnalyticCard title="Shortlist Rate" value={analytics.shortlistRate ?? '0%'} icon={BarChart2} colorClass="orange" footer="Target: 20%" />
          <AnalyticCard title="Profile Engagement" value={analytics.engagementScore ?? 0} icon={TrendingUp} colorClass="indigo" footer={`${analytics.postViews ?? 0} post views`} />
        </div>

        {/* --- Add Job Form (FIXED - removed applicants and views inputs) --- */}
        {showAddJob && (
          <div style={{ backgroundColor: '#f3f4f6', padding: '1.5rem', borderRadius: '0.5rem', marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', fontWeight: 600, color: '#333' }}>Post New Job</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <input
                placeholder="Job Title"
                value={newJob.title}
                onChange={e => setNewJob(j => ({ ...j, title: e.target.value }))}
                style={{ padding: '0.5rem', borderRadius: '0.25rem', border: '1px solid #ccc' }}
              />
              <textarea
                placeholder="Job Description"
                value={newJob.description}
                onChange={e => setNewJob(j => ({ ...j, description: e.target.value }))}
                style={{ padding: '0.5rem', borderRadius: '0.25rem', border: '1px solid #ccc', minHeight: '80px', fontFamily: 'inherit' }}
              />
              <select
                value={newJob.status}
                onChange={e => setNewJob(j => ({ ...j, status: e.target.value }))}
                style={{ padding: '0.5rem', borderRadius: '0.25rem', border: '1px solid #ccc' }}
              >
                <option>Active</option>
                <option>Paused</option>
              </select>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  onClick={() => handleCreateJob(newJob)}
                  style={{ flex: 1, padding: '0.75rem', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '0.25rem', fontWeight: 600, cursor: 'pointer' }}
                >
                  Create Job
                </button>
                <button
                  onClick={() => setShowAddJob(false)}
                  style={{ flex: 1, padding: '0.75rem', backgroundColor: '#999', color: 'white', border: 'none', borderRadius: '0.25rem', fontWeight: 600, cursor: 'pointer' }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* --- Main Content Grid: Jobs & Candidates --- */}
        <div className={styles.gridContainer}>
          {/* Recent Jobs (3/4 width) */}
          <div className={styles.colSpan3}>
            <div className={styles.card} style={{padding: '0'}}>
              <h2 className={styles.greetingTitle} style={{fontSize: '1.5rem', padding: '1.5rem', borderBottom: '1px solid #0e0f0fff'}}>Recent Job Posts</h2>
              <div style={{padding: '1.5rem'}}>
                <div className="space-y-4">
                  {jobPosts.map(job => (
                    <div key={job.id} className={styles.card} style={{padding: '1.5rem', marginBottom: '1rem'}}>
                      {editingJobId === job.id ? (
                        <>
                          <input
                            value={editJob.title || ''}
                            onChange={e => setEditJob(j => ({ ...j, title: e.target.value }))}
                            placeholder="Job Title"
                            style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem', borderRadius: '0.25rem', border: '1px solid #ccc' }}
                          />
                          <textarea
                            value={editJob.description || ''}
                            onChange={e => setEditJob(j => ({ ...j, description: e.target.value }))}
                            placeholder="Job Description"
                            style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem', borderRadius: '0.25rem', border: '1px solid #ccc', minHeight: '80px', fontFamily: 'inherit' }}
                          />
                          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
                            <select
                              value={editJob.status || ''}
                              onChange={e => setEditJob(j => ({ ...j, status: e.target.value }))}
                              style={{ flex: 1, padding: '0.5rem', borderRadius: '0.25rem', border: '1px solid #ccc' }}
                            >
                              <option>Active</option>
                              <option>Paused</option>
                            </select>
                          </div>
                          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
                            <button
                              onClick={() => handleUpdateJob(job.id, editJob)}
                              style={{ flex: 1, padding: '0.5rem', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '0.25rem', fontWeight: 600, cursor: 'pointer' }}
                            >
                              Save
                            </button>
                            <button
                              onClick={cancelEdit}
                              style={{ flex: 1, padding: '0.5rem', backgroundColor: '#999', color: 'white', border: 'none', borderRadius: '0.25rem', fontWeight: 600, cursor: 'pointer' }}
                            >
                              Cancel
                            </button>
                          </div>
                        </>
                      ) : (
                        <>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                            <h3 style={{ fontWeight: 700, fontSize: '1.1rem',color:'black' }}>{job.title}</h3>
                            <span style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem', fontWeight: 600, borderRadius: '50px', backgroundColor: job.status === 'Active' ? '#d1fae5' : '#fee2e2', color: job.status === 'Active' ? '#065f46' : '#991b1b' }}>
                              {job.status}
                            </span>
                          </div>
                          {job.description && (
                            <p style={{ marginBottom: '1rem', fontSize: '0.9rem', color: '#555' }}>{job.description}</p>
                          )}
                          <div style={{ marginBottom: '1rem', fontSize: '0.9rem', color: '#666' }}>
                            <p style={{ marginBottom: '0.5rem' }}><Users size={14} style={{ marginRight: '0.5rem', display: 'inline' }} /> {job.applicants || 0} Applicants</p>
                            <p style={{ marginBottom: '0.5rem' }}><Eye size={14} style={{ marginRight: '0.5rem', display: 'inline' }} /> {job.views || 0} Views</p>
                            <p><Clock size={14} style={{ marginRight: '0.5rem', display: 'inline' }} /> Published {job.published}</p>
                          </div>
                          <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button
                              onClick={() => startEdit(job)}
                              style={{ flex: 1, padding: '0.5rem', backgroundColor: '#f3f4f6', color: '#333', border: 'none', borderRadius: '0.25rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                            >
                              <Edit size={18} /> Edit
                            </button>
                            <button
                              onClick={() => { if (window.confirm('Delete job?')) handleDeleteJob(job.id); }}
                              style={{ flex: 1, padding: '0.5rem', backgroundColor: '#fee2e2', color: '#991b1b', border: 'none', borderRadius: '0.25rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                            >
                              Delete
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Top Candidates (1/4 width) - RESTORED */}
          <div className={styles.colSpan1}>
            <div className={styles.card} style={{padding: '0'}}>
                <h2 className={styles.greetingTitle} style={{fontSize: '1.5rem', padding: '1.5rem', borderBottom: '1px solid #f3f4f6'}}>Top Candidates</h2>
                <div style={{padding: '1rem'}}>
                  {candidates.map(candidate => <CandidateCard key={candidate.id} candidate={candidate} />)}
                  <a href="#" className={`${styles.btn} ${styles.btnSecondary}`} style={{marginTop: '0.5rem', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                    <Users size={18} style={{marginRight: '0.25rem'}}/> View All Candidates
                  </a>
                </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default EmployerDashboard;