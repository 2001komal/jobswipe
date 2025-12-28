import React, { useState, useMemo, useEffect } from 'react';
import { Search, MapPin, Sliders, Briefcase, Zap, Clock, Bookmark, ChevronLeft, ChevronRight, X, ArrowDownUp, LayoutDashboard, User, Heart, Lightbulb, Menu, Trash2, Eye, Calendar, IndianRupee } from 'lucide-react';
import styles from './JobsPage.module.css';
import JobsService from '../../services/JobsService';
  import { Link } from "react-router-dom";

// --- APPLY NOW FORM MODAL ---
const ApplyNowForm = ({ open, onClose, job }) => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        coverLetter: '',
        resume: null
    });
    const [uploading, setUploading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Applying for job:', job?.title);
        console.log('Application data:', formData);
        // Here you would typically send the application to your backend
        alert(`Application submitted for ${job?.title}!`);
        onClose();
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file && file.type === 'application/pdf') {
            setFormData({ ...formData, resume: file });
        } else {
            alert('Please upload a PDF file');
        }
    };

    if (!open) return null;

    return (
        <div className={styles.modalOverlay}>
            <div className={styles.modalContent}>
                <div className={styles.modalHeader}>
                    <h2>Apply for {job?.title}</h2>
                    <button className={styles.closeButton} onClick={onClose}>
                        <X size={24} />
                    </button>
                </div>
                
                <form onSubmit={handleSubmit} className={styles.applicationForm}>
                    <div className={styles.formGroup}>
                        <label>Full Name *</label>
                        <input 
                            type="text" 
                            required
                            value={formData.fullName}
                            onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                            placeholder="Enter your full name"
                        />
                    </div>
                    
                    <div className={styles.formGroup}>
                        <label>Email Address *</label>
                        <input 
                            type="email" 
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            placeholder="Enter your email"
                        />
                    </div>
                    
                    <div className={styles.formGroup}>
                        <label>Phone Number *</label>
                        <input 
                            type="tel" 
                            required
                            value={formData.phone}
                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                            placeholder="Enter your phone number"
                        />
                    </div>
                    
                    <div className={styles.formGroup}>
                        <label>Cover Letter</label>
                        <textarea 
                            rows="4"
                            value={formData.coverLetter}
                            onChange={(e) => setFormData({...formData, coverLetter: e.target.value})}
                            placeholder="Why are you interested in this position?"
                        />
                    </div>
                    
                    <div className={styles.formGroup}>
                        <label>Upload Resume (PDF only) *</label>
                        <input 
                            type="file"
                            accept=".pdf"
                            onChange={handleFileChange}
                            required
                        />
                        {formData.resume && (
                            <p className={styles.fileName}>Selected: {formData.resume.name}</p>
                        )}
                    </div>
                    
                    <div className={styles.formButtons}>
                        <button type="button" onClick={onClose} className={styles.cancelButton}>
                            Cancel
                        </button>
                        <button type="submit" className={styles.submitButton} disabled={uploading}>
                            {uploading ? 'Submitting...' : 'Submit Application'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

// --- SAVED JOBS MODAL ---
const SavedJobsModal = ({ open, onClose, savedJobs, onRemoveJob, onViewDetails, onApplyNow }) => {
    const [isSavedJobsOpen, setIsSavedJobsOpen] = useState(open);

    useEffect(() => {
        setIsSavedJobsOpen(open);
    }, [open]);

    const handleClose = () => {
        setIsSavedJobsOpen(false);
        onClose();
    };

    if (!isSavedJobsOpen) return null;

    return (
        <div className={styles.modalOverlay}>
            <div className={styles.modalContent}>
                <div className={styles.modalHeader}>
                    <h2>Manage Saved Jobs ({savedJobs.length})</h2>
                    <button className={styles.closeButton} onClick={handleClose}>
                        <X size={24} />
                    </button>
                </div>
                
                <div className={styles.savedJobsContainer}>
                    {savedJobs.length === 0 ? (
                        <div className={styles.noSavedJobs}>
                            <Heart size={48} className={styles.emptyHeartIcon} />
                            <p>You haven't saved any jobs yet.</p>
                            <p>Browse jobs and click the bookmark icon to save them!</p>
                        </div>
                    ) : (
                        <div className={styles.savedJobsList}>
                            {savedJobs.map((job, index) => (
                                <div key={job.id || index} className={styles.savedJobCard}>
                                    <div className={styles.savedJobHeader}>
                                        <div>
                                            <h3 className={styles.savedJobTitle}>{job.title}</h3>
                                            <p className={styles.savedJobCompany}>{job.company}</p>
                                        </div>
                                        <button 
                                            className={styles.removeButton}
                                            onClick={() => onRemoveJob(job.id)}
                                            title="Remove from saved"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                    
                                    <div className={styles.savedJobDetails}>
                                        <div className={styles.detailRow}>
                                            <MapPin size={16} className={styles.detailIcon} />
                                            <span>{job.location}</span>
                                        </div>
                                        <div className={styles.detailRow}>
                                            <IndianRupee size={16} className={styles.detailIcon} />
                                            <span>{job.salary || 'Salary not specified'}</span>
                                        </div>
                                        <div className={styles.detailRow}>
                                            <Calendar size={16} className={styles.detailIcon} />
                                            <span>Saved {job.savedDate || 'recently'}</span>
                                        </div>
                                    </div>
                                    
                                    <div className={styles.savedJobActions}>
                                        <button 
                                            className={styles.viewDetailsButton}
                                            onClick={() => {
                                                onViewDetails(job);
                                                handleClose();
                                            }}
                                        >
                                            <Eye size={16} />
                                            View Details
                                        </button>
                                        <button 
                                            className={styles.applySavedButton}
                                            onClick={() => {
                                                onApplyNow(job);
                                                handleClose();
                                            }}
                                        >
                                            Apply Now
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                
                <div className={styles.savedJobsFooter}>
                    <button className={styles.doneButton} onClick={handleClose}>
                        Done
                    </button>
                </div>
            </div>
        </div>
    );
};

// --- HEADER COMPONENT ---
const Header = ({ savedJobsCount, onSavedJobsClick }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navItems = [
        { text: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
        { text: 'Profile', icon: User, href: '/profile' },
        { 
            text: 'Saved Jobs', 
            icon: Heart, 
            href: '#',
            onClick: onSavedJobsClick,
            badge: savedJobsCount > 0 ? savedJobsCount : null
        },
    ];

    return (
        <header className={styles.mainHeader}>
            <div className={styles.headerContainer}>
                {/* Logo */}

<div className={styles.logo}>
  <Link to="/dashboard" className={styles.logoLink}>
    <h1>
      <span className={styles.logoJob}>Job</span>
      <span className={styles.logoVibes}>Vibes</span>
    </h1>
  </Link>
</div>


                {/* Desktop Navigation */}
                <nav className={styles.desktopNav}>
                    {navItems.map((item) => (
                        <a 
                            key={item.text} 
                            href={item.href}
                            className={`${styles.navLink} ${item.active ? styles.activeNavLink : ''}`}
                            onClick={(e) => {
                                if (item.onClick) {
                                    e.preventDefault();
                                    item.onClick();
                                }
                            }}
                        >
                            <item.icon size={18} />
                            {item.text}
                            {item.badge && (
                                <span className={styles.navBadge}>{item.badge}</span>
                            )}
                        </a>
                    ))}
                </nav>

                {/* Mobile Menu Button */}
                <button 
                    className={styles.menuButton}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <Menu size={24} />
                </button>
            </div>

            {/* Mobile Navigation Menu */}
            {isMenuOpen && (
                <div className={styles.mobileNav}>
                    {navItems.map((item) => (
                        <a 
                            key={item.text} 
                            href={item.href}
                            className={`${styles.mobileNavLink} ${item.active ? styles.activeMobileNavLink : ''}`}
                            onClick={(e) => {
                                if (item.onClick) {
                                    e.preventDefault();
                                    item.onClick();
                                }
                                setIsMenuOpen(false);
                            }}
                        >
                            <item.icon size={20} />
                            {item.text}
                            {item.badge && (
                                <span className={styles.mobileNavBadge}>{item.badge}</span>
                            )}
                        </a>
                    ))}
                </div>
            )}
        </header>
    );
};

// --- REUSABLE COMPONENTS ---

// 1. Job Card (Updated with Save functionality)
const JobCard = ({ job, onApplyNow, onSaveJob, isSaved }) => {
    const handleSaveJob = (e) => {
        e.stopPropagation();
        onSaveJob(job);
    };

    return (
        <div className={styles.jobCard}>
            <div className={styles.cardHeader}>
                <h3 className={styles.jobTitle}>{job.title}</h3>
                {job.isHot && <span className={styles.hotBadge}><Zap className={styles.hotIcon} /> Hot Job</span>}
            </div>
            <div className={styles.cardDetails}>
                <p className={styles.detailItem}><Briefcase className={styles.detailIcon} /> {job.company}</p>
                <p className={styles.detailItem}><MapPin className={styles.detailIcon} /> {job.location} ({job.type})</p>
            </div>
            <div className={styles.cardSkills}>
                {job.skills?.slice(0, 3).map((skill, index) => (
                    <span key={index} className={styles.skillTag}>{skill}</span>
                ))}
            </div>
            <div className={styles.cardFooter}>
                <span className={styles.postedTime}><Clock className={styles.clockIcon} /> {job.posted}</span>
                <button 
                    className={styles.applyButton}
                    onClick={() => onApplyNow(job)}
                >
                    Apply Now <ArrowDownUp className={styles.applyIcon} />
                </button>
                <button 
                    className={`${styles.bookmarkButton} ${isSaved ? styles.savedBookmark : ''}`} 
                    title={isSaved ? "Remove from saved" : "Save Job"}
                    onClick={handleSaveJob}
                >
                    <Bookmark className={styles.bookmarkIcon} />
                </button>
            </div>
        </div>
    );
};

// 2. Search Bar (Unchanged)
const SearchBar = ({ filters, setFilters }) => {
    const [keyword, setKeyword] = useState(filters.keyword || '');
    const [location, setLocation] = useState(filters.location || '');

    const handleSearch = (e) => {
        e.preventDefault();
        setFilters(prev => ({ ...prev, keyword, location, page: 1 }));
    };

    return (
        <form className={styles.searchBar} onSubmit={handleSearch}>
            <div className={styles.searchInputGroup}>
                <Search className={styles.searchIcon} />
                <input 
                    type="text" 
                    placeholder="Search by title, company, or skills..." 
                    className={styles.searchInput}
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                />
            </div>
            <div className={styles.searchInputGroup}>
                <MapPin className={styles.searchIcon} />
                <input 
                    type="text" 
                    placeholder="Location (e.g., Remote, Bengaluru)" 
                    className={styles.searchInput}
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                />
            </div>
            <button type="submit" className={styles.searchButton}>Search Jobs</button>
        </form>
    );
};

// 3. Filter Sidebar (Unchanged)
const FilterSidebar = ({ filters, setFilters, totalResults }) => {
    const FILTER_OPTIONS = {
        experience: ['Entry-Level', 'Mid-Level', 'Senior', 'Expert'],
        role: ['Software Development', 'Design', 'Data Science & AI', 'IT Infrastructure', 'Content Creation'],
        skills: ['React', 'Node.js', 'Python', 'AWS', 'Figma'],
    };

    const handleFilterChange = (key, value) => {
        setFilters(prev => {
            const current = prev[key] || [];
            const newFilter = current.includes(value)
                ? current.filter(item => item !== value)
                : [...current, value];
            
            return { ...prev, [key]: newFilter, page: 1 };
        });
    };

    const handleClearFilters = () => {
        setFilters({ keyword: '', location: '', page: 1 });
    };

    return (
        <aside className={styles.filterSidebar}>
            <div className={styles.filterHeader}>
                <Sliders className={styles.filterHeaderIcon} />
                <h3 className={styles.filterHeaderTitle}>Filters ({totalResults})</h3>
                <button className={styles.clearButton} onClick={handleClearFilters}>
                    <X className={styles.clearIcon} /> Clear All
                </button>
            </div>
            
            {Object.keys(FILTER_OPTIONS).map(key => (
                <div key={key} className={styles.filterSection}>
                    <h4 className={styles.filterSectionTitle}>
                        {key.charAt(0).toUpperCase() + key.slice(1)}
                    </h4>
                    <div className={styles.checkboxGroup}>
                        {FILTER_OPTIONS[key].map(option => (
                            <label key={option} className={styles.checkboxLabel}>
                                <input 
                                    type="checkbox" 
                                    checked={(filters[key] || []).includes(option)}
                                    onChange={() => handleFilterChange(key, option)}
                                    className={styles.checkbox}
                                />
                                {option}
                            </label>
                        ))}
                    </div>
                </div>
            ))}
        </aside>
    );
};

// 4. Pagination Component (Unchanged)
const Pagination = ({ totalJobs, jobsPerPage, currentPage, setPage }) => {
    const totalPages = Math.ceil(totalJobs / jobsPerPage);

    if (totalPages <= 1) return null;

    return (
        <div className={styles.pagination}>
            <button 
                onClick={() => setPage(currentPage - 1)} 
                disabled={currentPage === 1}
                className={styles.paginationButton}
            >
                <ChevronLeft className={styles.paginationIcon} /> Previous
            </button>

            <span className={styles.pageInfo}>
                Page {currentPage} of {totalPages}
            </span>

            <button 
                onClick={() => setPage(currentPage + 1)} 
                disabled={currentPage === totalPages}
                className={styles.paginationButton}
            >
                Next <ChevronRight className={styles.paginationIcon} />
            </button>
        </div>
    );
};

// --- MAIN PAGE COMPONENT ---
const JobsPage = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [savedJobs, setSavedJobs] = useState([]);

    const [filters, setFilters] = useState({ 
        keyword: '', 
        location: '', 
        experience: [], 
        role: [], 
        skills: [],
        page: 1,
    });

    // Modal States
    const [showApplyForm, setShowApplyForm] = useState(false);
    const [showSavedJobs, setShowSavedJobs] = useState(false);
    const [selectedJob, setSelectedJob] = useState(null);

    const jobsPerPage = 3;

    // Initialize with some sample saved jobs
    useEffect(() => {
        const initialSavedJobs = [
            {
                id: 1,
                title: 'Senior UI Designer',
                company: 'Creative Flow',
                location: 'Delhi NCR',
                salary: '₹18L - ₹25L',
                savedDate: '2 days ago',
                type: 'Full-time',
                skills: ['Figma', 'UI/UX', 'React'],
                isHot: true,
                posted: '2 days ago'
            },
            {
                id: 2,
                title: 'DevOps Specialist',
                company: 'CloudNet',
                location: 'Hyderabad',
                salary: '₹15L - ₹22L',
                savedDate: '1 week ago',
                type: 'Full-time',
                skills: ['AWS', 'Docker', 'Kubernetes'],
                posted: '5 days ago'
            }
        ];
        setSavedJobs(initialSavedJobs);
    }, []);

    // FETCH JOBS FROM API
    useEffect(() => {
        JobsService.getAllJobs()
            .then((res) => {
                if (res.data.success) {
                    console.log("Fetched jobs:", res.data.jobs);
                    setJobs(res.data.jobs);
                }
                else{
                    console.error("Failed to fetch jobs:", res.data.message);
                }
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    // FILTER LOGIC
    const filteredJobs = useMemo(() => {
        let results = jobs;

        if (filters.keyword || filters.location) {
            const keyword = filters.keyword.toLowerCase();
            const location = filters.location.toLowerCase();

            results = results.filter(job => 
                (job.title.toLowerCase().includes(keyword) || 
                 job.company.toLowerCase().includes(keyword) ||
                 job.skills.some(skill => skill.toLowerCase().includes(keyword))) &&
                job.location.toLowerCase().includes(location)
            );
        }

        ['experience', 'role'].forEach(key => {
            if (filters[key].length > 0) {
                results = results.filter(job => filters[key].includes(job[key]));
            }
        });

        if (filters.skills.length > 0) {
            results = results.filter(job => 
                job.skills.some(skill => filters.skills.includes(skill))
            );
        }

        return results;
    }, [filters, jobs]);

    // Pagination Logic
    const totalJobs = filteredJobs.length;
    const startIndex = (filters.page - 1) * jobsPerPage;
    const paginatedJobs = filteredJobs.slice(startIndex, startIndex + jobsPerPage);

    const setPage = (page) => setFilters(prev => ({ ...prev, page }));

    // Handle Apply Now Click
    const handleApplyNow = (job) => {
        setSelectedJob(job);
        setShowApplyForm(true);
    };

    // Handle Save Job
    const handleSaveJob = (job) => {
        setSavedJobs(prev => {
            const isAlreadySaved = prev.some(savedJob => savedJob.id === job.id);
            
            if (isAlreadySaved) {
                // Remove from saved
                return prev.filter(savedJob => savedJob.id !== job.id);
            } else {
                // Add to saved with saved date
                const savedJob = {
                    ...job,
                    savedDate: 'Today',
                    id: job.id || Date.now()
                };
                return [...prev, savedJob];
            }
        });
    };

    // Handle Remove Saved Job
    const handleRemoveSavedJob = (jobId) => {
        setSavedJobs(prev => prev.filter(job => job.id !== jobId));
    };

    // Check if a job is saved
    const isJobSaved = (job) => {
        return savedJobs.some(savedJob => savedJob.id === job.id);
    };

    return (
        <>
            <Header 
                savedJobsCount={savedJobs.length}
                onSavedJobsClick={() => setShowSavedJobs(true)}
            />
            
            <div className={styles.jobsPageContainer}>
                <header className={styles.pageHeader}>
                    <h1>Find Your Dream Job in India !!</h1>
                </header>
                
                <SearchBar filters={filters} setFilters={setFilters} />

                <div className={styles.mainContent}>
                    
                    <FilterSidebar 
                        filters={filters} 
                        setFilters={setFilters} 
                        totalResults={totalJobs}
                    />

                    <main className={styles.jobListContainer}>
                        <div className={styles.jobListHeader}>
                            <h2 className={styles.jobListTitle}>
                                Showing {totalJobs} Available Jobs
                            </h2>
                            <button 
                                className={styles.viewSavedJobsButton}
                                onClick={() => setShowSavedJobs(true)}
                            >
                                <Heart size={18} />
                                View Saved Jobs ({savedJobs.length})
                            </button>
                        </div>

                        {paginatedJobs.length > 0 ? (
                            <div className={styles.jobList}>
                                {paginatedJobs.map(job => (
                                    <JobCard 
                                        key={job.id} 
                                        job={job} 
                                        onApplyNow={handleApplyNow}
                                        onSaveJob={handleSaveJob}
                                        isSaved={isJobSaved(job)}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className={styles.noResults}>
                                <Briefcase className={styles.noResultsIcon} />
                                <p>No jobs match your current search and filters. Try widening your criteria!</p>
                            </div>
                        )}
                        
                        <Pagination 
                            totalJobs={totalJobs} 
                            jobsPerPage={jobsPerPage} 
                            currentPage={filters.page} 
                            setPage={setPage}
                        />
                    </main>
                </div>
            </div>

            {/* Apply Now Form Modal */}
            <ApplyNowForm 
                open={showApplyForm}
                onClose={() => setShowApplyForm(false)}
                job={selectedJob}
            />

            {/* Saved Jobs Modal */}
            <SavedJobsModal 
                open={showSavedJobs}
                onClose={() => setShowSavedJobs(false)}
                savedJobs={savedJobs}
                onRemoveJob={handleRemoveSavedJob}
                onViewDetails={handleApplyNow}
                onApplyNow={handleApplyNow}
            />
        </>
    );
};

export default JobsPage;