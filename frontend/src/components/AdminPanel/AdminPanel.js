import React from 'react';
import { Link } from "react-router-dom";
import {
    LayoutDashboard, Users, Briefcase, BarChart, Settings, Home, 
    Edit, Trash2, Zap, Menu, X, ArrowRight, FileText, Code, Info,
    Plus, Save, XCircle, Image as ImageIcon
} from 'lucide-react';
// Import the CSS Module
import styles from './AdminPanel.module.css';
import { getAdminDashboard, createCandidate, updateCandidate, deleteCandidate, createEmployer, updateEmployer, deleteEmployer, createJob, updateJob, deleteJob } from '../../services/adminService';

// 1. Sidebar Link
const SidebarLink = ({ icon: Icon, title, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`${styles.sidebarLink} ${isActive ? styles.sidebarLinkActive : styles.sidebarLinkInactive}`}
    >
        <Icon className={styles.sidebarIcon} />
        <span className={styles.sidebarTitle}>{title}</span>
    </button>
);

// 2. Metric Card
const MetricCard = ({ title, value, icon: Icon, color, subtitle = null }) => (
    <div className={styles.metricCard}>
        <div className={styles.metricContent}>
            <div>
                <p className={styles.metricTitle}>{title}</p>
                <h4 className={`${styles.metricValue} ${styles[color]}`}>{value}</h4>
            </div>
            <div className={`${styles.metricIconWrapper} ${styles[color + 'Bg']}`}>
                <Icon className={`${styles.metricIcon} ${styles[color]}`} />
            </div>
        </div>
        {subtitle && <p className={styles.metricSubtitle}>{subtitle}</p>}
    </div>
);

// Helper for status badge
const StatusBadge = ({ status, type }) => {
    let badgeClass = '';
    if (type === 'candidate') {
        badgeClass = status === 'Active' ? styles.statusActive : styles.statusSuspended;
    } else if (type === 'employer') {
        badgeClass = status === 'Verified' ? styles.statusActive : styles.statusPending;
    } else if (type === 'job') {
        badgeClass = status === 'Active' ? styles.statusActive : styles.statusInactive;
    }
    
    return (
        <span className={`${styles.statusBadge} ${badgeClass}`}>
            {status}
        </span>
    );
};

// --- ABOUT MANAGEMENT COMPONENT ---
const AboutManagement = () => {
    const [aboutData, setAboutData] = React.useState([
        { id: 1, title: "Our Mission", subTitle: "Connecting Talent with Opportunities", description: "We aim to revolutionize the job search experience.", image: "/mission.jpg", status: "Active" },
        { id: 2, title: "Our Vision", subTitle: "Future of Hiring", description: "Creating seamless connections between employers and candidates.", image: "/vision.jpg", status: "Active" },
        { id: 3, title: "Our Team", subTitle: "Meet the Experts", description: "A dedicated team of professionals working for you.", image: "/team.jpg", status: "Inactive" }
    ]);

    const [showAddForm, setShowAddForm] = React.useState(false);
    const [editingId, setEditingId] = React.useState(null);
    const [newAbout, setNewAbout] = React.useState({ title: '', subTitle: '', description: '', image: '', status: 'Active' });
    const [editAbout, setEditAbout] = React.useState({});

    const handleAddAbout = () => {
        const newId = aboutData.length > 0 ? Math.max(...aboutData.map(item => item.id)) + 1 : 1;
        setAboutData([...aboutData, { ...newAbout, id: newId }]);
        setNewAbout({ title: '', subTitle: '', description: '', image: '', status: 'Active' });
        setShowAddForm(false);
    };

    const startEdit = (item) => {
        setEditingId(item.id);
        setEditAbout({ ...item });
    };

    const saveEdit = () => {
        setAboutData(aboutData.map(item => 
            item.id === editingId ? { ...editAbout, id: editingId } : item
        ));
        setEditingId(null);
        setEditAbout({});
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditAbout({});
    };

    const handleDelete = (id) => {
        if (window.confirm('Delete this about section?')) {
            setAboutData(aboutData.filter(item => item.id !== id));
        }
    };

    return (
        <div className={styles.dashboardContainer}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h2 className={styles.sectionTitle}>About Page Content Management</h2>
                <button 
                    className={styles.actionButtonPrimary} 
                    onClick={() => setShowAddForm(!showAddForm)}
                >
                    <Plus size={16} style={{ marginRight: '8px' }} />
                    {showAddForm ? 'Cancel' : 'Add About Section'}
                </button>
            </div>

            {/* Add Form */}
            {showAddForm && (
                <div className={styles.card} style={{ marginBottom: '1rem', padding: '1.5rem' }}>
                    <h3 className={styles.cardTitle} style={{ marginBottom: '1rem' }}>Add New About Section</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                        <input 
                            placeholder="Title" 
                            value={newAbout.title}
                            onChange={e => setNewAbout({...newAbout, title: e.target.value})}
                            style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                        />
                        <input 
                            placeholder="Sub Title" 
                            value={newAbout.subTitle}
                            onChange={e => setNewAbout({...newAbout, subTitle: e.target.value})}
                            style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                        />
                        <input 
                            placeholder="Image URL" 
                            value={newAbout.image}
                            onChange={e => setNewAbout({...newAbout, image: e.target.value})}
                            style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                        />
                        <select 
                            value={newAbout.status}
                            onChange={e => setNewAbout({...newAbout, status: e.target.value})}
                            style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                        >
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                        </select>
                        <textarea 
                            placeholder="Description" 
                            value={newAbout.description}
                            onChange={e => setNewAbout({...newAbout, description: e.target.value})}
                            style={{ gridColumn: '1 / -1', padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem', minHeight: '100px' }}
                            rows={4}
                        />
                        <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                            <button 
                                className={styles.actionButtonCancel}
                                onClick={() => setShowAddForm(false)}
                            >
                                Cancel
                            </button>
                            <button 
                                className={styles.actionButtonSave}
                                onClick={handleAddAbout}
                                style={{ backgroundColor: '#48bb78', color: 'white', padding: '0.5rem 1rem', borderRadius: '0.375rem', border: 'none', cursor: 'pointer' }}
                            >
                                <Save size={16} style={{ marginRight: '8px' }} />
                                Add Section
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* About Table */}
            <div className={styles.card}>
                <h3 className={styles.cardTitle}>About Sections</h3>
                <div className={styles.tableWrapper}>
                    <table className={styles.dataTablet}>
                        <thead className={styles.tableHead}>
                            <tr>
                                <th className={styles.tableHeader}>Title</th>
                                <th className={styles.tableHeader}>Sub Title</th>
                                <th className={styles.tableHeader}>Description</th>
                                <th className={styles.tableHeader}>Image</th>
                                <th className={styles.tableHeader}>Status</th>
                                <th className={`${styles.tableHeader} ${styles.tableHeaderActions}`}>Actions</th>
                            </tr>
                        </thead>
                        <tbody className={styles.tableBody}>
                            {aboutData.map(item => (
                                <tr key={item.id} className={styles.tableRow}>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <input 
                                                value={editAbout.title || ''} 
                                                onChange={e => setEditAbout({...editAbout, title: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%' }}
                                            />
                                        ) : item.title}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <input 
                                                value={editAbout.subTitle || ''} 
                                                onChange={e => setEditAbout({...editAbout, subTitle: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%' }}
                                            />
                                        ) : item.subTitle}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <textarea 
                                                value={editAbout.description || ''} 
                                                onChange={e => setEditAbout({...editAbout, description: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%', minHeight: '60px' }}
                                                rows={3}
                                            />
                                        ) : (
                                            <div style={{ maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                {item.description.length > 100 
                                                    ? `${item.description.substring(0, 100)}...` 
                                                    : item.description}
                                            </div>
                                        )}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <input 
                                                value={editAbout.image || ''} 
                                                onChange={e => setEditAbout({...editAbout, image: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%' }}
                                                placeholder="Image URL"
                                            />
                                        ) : (
                                            <div style={{ display: 'flex', alignItems: 'center', color: '#718096' }}>
                                                <ImageIcon size={16} style={{ marginRight: '8px', opacity: 0.7 }} />
                                                {item.image ? 'Image Set' : 'No Image'}
                                            </div>
                                        )}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <select 
                                                value={editAbout.status || ''} 
                                                onChange={e => setEditAbout({...editAbout, status: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%' }}
                                            >
                                                <option value="Active">Active</option>
                                                <option value="Inactive">Inactive</option>
                                            </select>
                                        ) : (
                                            <StatusBadge status={item.status} type="job" />
                                        )}
                                    </td>
                                    <td className={`${styles.tableData} ${styles.tableDataActions}`}>
                                        {editingId === item.id ? (
                                            <>
                                                <button 
                                                    className={styles.actionButtonSave} 
                                                    onClick={saveEdit}
                                                    style={{ marginRight: '8px', backgroundColor: '#48bb78', color: 'white', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', border: 'none', cursor: 'pointer' }}
                                                >
                                                    <Save size={14} />
                                                </button>
                                                <button 
                                                    className={styles.actionButtonCancel} 
                                                    onClick={cancelEdit}
                                                    style={{ backgroundColor: '#e53e3e', color: 'white', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', border: 'none', cursor: 'pointer' }}
                                                >
                                                    <XCircle size={14} />
                                                </button>
                                            </>
                                        ) : (
                                            <>
                                                <button 
                                                    className={styles.actionButtonEdit} 
                                                    title="Edit" 
                                                    onClick={() => startEdit(item)}
                                                    style={{ marginRight: '8px' }}
                                                >
                                                    <Edit className={styles.actionIcon} />
                                                </button>
                                                <button 
                                                    className={styles.actionButtonDelete} 
                                                    title="Delete" 
                                                    onClick={() => handleDelete(item.id)}
                                                >
                                                    <Trash2 className={styles.actionIcon} />
                                                </button>
                                            </>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

// --- BLOGS MANAGEMENT COMPONENT ---
const BlogsManagement = () => {
    const [blogsData, setBlogsData] = React.useState([
        { id: 1, title: "How to Ace Your Interview", description: "Tips and tricks for successful interviews.", image: "/blog1.jpg", status: "Published" },
        { id: 2, title: "Remote Work Best Practices", description: "Mastering the art of working from home.", image: "/blog2.jpg", status: "Draft" },
        { id: 3, title: "Future of Tech Jobs", description: "Emerging technologies and job opportunities.", image: "/blog3.jpg", status: "Published" }
    ]);

    const [showAddForm, setShowAddForm] = React.useState(false);
    const [editingId, setEditingId] = React.useState(null);
    const [newBlog, setNewBlog] = React.useState({ title: '', description: '', image: '', status: 'Draft' });
    const [editBlog, setEditBlog] = React.useState({});

    const handleAddBlog = () => {
        const newId = blogsData.length > 0 ? Math.max(...blogsData.map(item => item.id)) + 1 : 1;
        setBlogsData([...blogsData, { ...newBlog, id: newId }]);
        setNewBlog({ title: '', description: '', image: '', status: 'Draft' });
        setShowAddForm(false);
    };

    const startEdit = (item) => {
        setEditingId(item.id);
        setEditBlog({ ...item });
    };

    const saveEdit = () => {
        setBlogsData(blogsData.map(item => 
            item.id === editingId ? { ...editBlog, id: editingId } : item
        ));
        setEditingId(null);
        setEditBlog({});
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditBlog({});
    };

    const handleDelete = (id) => {
        if (window.confirm('Delete this blog post?')) {
            setBlogsData(blogsData.filter(item => item.id !== id));
        }
    };

    return (
        <div className={styles.dashboardContainer}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h2 className={styles.sectionTitle}>Blogs Management</h2>
                <button 
                    className={styles.actionButtonPrimary} 
                    onClick={() => setShowAddForm(!showAddForm)}
                >
                    <Plus size={16} style={{ marginRight: '8px' }} />
                    {showAddForm ? 'Cancel' : 'Add Blog Post'}
                </button>
            </div>

            {/* Add Form */}
            {showAddForm && (
                <div className={styles.card} style={{ marginBottom: '1rem', padding: '1.5rem' }}>
                    <h3 className={styles.cardTitle} style={{ marginBottom: '1rem' }}>Add New Blog Post</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                        <input 
                            placeholder="Blog Title" 
                            value={newBlog.title}
                            onChange={e => setNewBlog({...newBlog, title: e.target.value})}
                            style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                        />
                        <input 
                            placeholder="Image URL" 
                            value={newBlog.image}
                            onChange={e => setNewBlog({...newBlog, image: e.target.value})}
                            style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                        />
                        <select 
                            value={newBlog.status}
                            onChange={e => setNewBlog({...newBlog, status: e.target.value})}
                            style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                        >
                            <option value="Draft">Draft</option>
                            <option value="Published">Published</option>
                            <option value="Archived">Archived</option>
                        </select>
                        <div style={{ gridColumn: '1 / -1' }}>
                            <textarea 
                                placeholder="Blog Description" 
                                value={newBlog.description}
                                onChange={e => setNewBlog({...newBlog, description: e.target.value})}
                                style={{ width: '100%', padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem', minHeight: '100px' }}
                                rows={4}
                            />
                        </div>
                        <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                            <button 
                                className={styles.actionButtonCancel}
                                onClick={() => setShowAddForm(false)}
                            >
                                Cancel
                            </button>
                            <button 
                                className={styles.actionButtonSave}
                                onClick={handleAddBlog}
                                style={{ backgroundColor: '#48bb78', color: 'white', padding: '0.5rem 1rem', borderRadius: '0.375rem', border: 'none', cursor: 'pointer' }}
                            >
                                <Save size={16} style={{ marginRight: '8px' }} />
                                Add Blog
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Blogs Table */}
            <div className={styles.card}>
                <h3 className={styles.cardTitle}>Blog Posts</h3>
                <div className={styles.tableWrapper}>
                    <table className={styles.dataTablet}>
                        <thead className={styles.tableHead}>
                            <tr>
                                <th className={styles.tableHeader}>Image</th>
                                <th className={styles.tableHeader}>Title</th>
                                <th className={styles.tableHeader}>Description</th>
                                <th className={styles.tableHeader}>Status</th>
                                <th className={`${styles.tableHeader} ${styles.tableHeaderActions}`}>Actions</th>
                            </tr>
                        </thead>
                        <tbody className={styles.tableBody}>
                            {blogsData.map(item => (
                                <tr key={item.id} className={styles.tableRow}>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <input 
                                                value={editBlog.image || ''} 
                                                onChange={e => setEditBlog({...editBlog, image: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%' }}
                                                placeholder="Image URL"
                                            />
                                        ) : (
                                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                                {item.image ? (
                                                    <img 
                                                        src={item.image} 
                                                        alt="Blog" 
                                                        style={{ width: '40px', height: '40px', borderRadius: '4px', objectFit: 'cover' }}
                                                    />
                                                ) : (
                                                    <div style={{ width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f7fafc', border: '1px dashed #e2e8f0', borderRadius: '4px', color: '#a0aec0' }}>
                                                        <ImageIcon size={20} />
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <input 
                                                value={editBlog.title || ''} 
                                                onChange={e => setEditBlog({...editBlog, title: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%' }}
                                            />
                                        ) : item.title}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <textarea 
                                                value={editBlog.description || ''} 
                                                onChange={e => setEditBlog({...editBlog, description: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%', minHeight: '60px' }}
                                                rows={3}
                                            />
                                        ) : (
                                            <div style={{ maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                {item.description.length > 100 
                                                    ? `${item.description.substring(0, 100)}...` 
                                                    : item.description}
                                            </div>
                                        )}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <select 
                                                value={editBlog.status || ''} 
                                                onChange={e => setEditBlog({...editBlog, status: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%' }}
                                            >
                                                <option value="Draft">Draft</option>
                                                <option value="Published">Published</option>
                                                <option value="Archived">Archived</option>
                                            </select>
                                        ) : (
                                            <StatusBadge 
                                                status={item.status} 
                                                type={item.status === 'Published' ? 'job' : 'candidate'} 
                                            />
                                        )}
                                    </td>
                                    <td className={`${styles.tableData} ${styles.tableDataActions}`}>
                                        {editingId === item.id ? (
                                            <>
                                                <button 
                                                    className={styles.actionButtonSave} 
                                                    onClick={saveEdit}
                                                    style={{ marginRight: '8px', backgroundColor: '#48bb78', color: 'white', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', border: 'none', cursor: 'pointer' }}
                                                >
                                                    <Save size={14} />
                                                </button>
                                                <button 
                                                    className={styles.actionButtonCancel} 
                                                    onClick={cancelEdit}
                                                    style={{ backgroundColor: '#e53e3e', color: 'white', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', border: 'none', cursor: 'pointer' }}
                                                >
                                                    <XCircle size={14} />
                                                </button>
                                            </>
                                        ) : (
                                            <>
                                                <button 
                                                    className={styles.actionButtonEdit} 
                                                    title="Edit" 
                                                    onClick={() => startEdit(item)}
                                                    style={{ marginRight: '8px' }}
                                                >
                                                    <Edit className={styles.actionIcon} />
                                                </button>
                                                <button 
                                                    className={styles.actionButtonDelete} 
                                                    title="Delete" 
                                                    onClick={() => handleDelete(item.id)}
                                                >
                                                    <Trash2 className={styles.actionIcon} />
                                                </button>
                                            </>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

// --- THEME MANAGEMENT COMPONENT ---
const ManageTheme = () => {
    const [themes, setThemes] = React.useState([
        { 
            id: 1, 
            name: "Default Blue", 
            primaryColor: "#3b82f6", 
            secondaryColor: "#1e40af", 
            accentColor: "#60a5fa",
            fontFamily: "Inter",
            borderRadius: "0.5rem",
            isActive: true,
            status: "Active"
        },
        { 
            id: 2, 
            name: "Dark Professional", 
            primaryColor: "#1f2937", 
            secondaryColor: "#111827", 
            accentColor: "#374151",
            fontFamily: "Roboto",
            borderRadius: "0.25rem",
            isActive: false,
            status: "Inactive"
        },
        { 
            id: 3, 
            name: "Green Fresh", 
            primaryColor: "#10b981", 
            secondaryColor: "#059669", 
            accentColor: "#34d399",
            fontFamily: "Poppins",
            borderRadius: "0.75rem",
            isActive: false,
            status: "Inactive"
        }
    ]);

    const [showAddForm, setShowAddForm] = React.useState(false);
    const [editingId, setEditingId] = React.useState(null);
    const [newTheme, setNewTheme] = React.useState({ 
        name: '', 
        primaryColor: '#3b82f6', 
        secondaryColor: '#1e40af', 
        accentColor: '#60a5fa',
        fontFamily: 'Inter',
        borderRadius: '0.5rem',
        status: 'Inactive'
    });
    const [editTheme, setEditTheme] = React.useState({});

    const handleAddTheme = () => {
        const newId = themes.length > 0 ? Math.max(...themes.map(t => t.id)) + 1 : 1;
        setThemes([...themes, { ...newTheme, id: newId, isActive: false }]);
        setNewTheme({ 
            name: '', 
            primaryColor: '#3b82f6', 
            secondaryColor: '#1e40af', 
            accentColor: '#60a5fa',
            fontFamily: 'Inter',
            borderRadius: '0.5rem',
            status: 'Inactive'
        });
        setShowAddForm(false);
    };

    const startEdit = (theme) => {
        setEditingId(theme.id);
        setEditTheme({ ...theme });
    };

    const saveEdit = () => {
        setThemes(themes.map(theme => 
            theme.id === editingId ? { ...editTheme, id: editingId } : theme
        ));
        setEditingId(null);
        setEditTheme({});
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditTheme({});
    };

    const handleDelete = (id) => {
        if (window.confirm('Delete this theme?')) {
            setThemes(themes.filter(theme => theme.id !== id));
        }
    };

    const activateTheme = (id) => {
        setThemes(themes.map(theme => ({
            ...theme,
            isActive: theme.id === id,
            status: theme.id === id ? "Active" : "Inactive"
        })));
    };

    const ColorPreview = ({ primary, secondary, accent }) => (
        <div style={{ display: 'flex', gap: '4px', marginTop: '8px' }}>
            <div style={{ width: '24px', height: '24px', backgroundColor: primary, borderRadius: '4px', border: '1px solid #e2e8f0' }}></div>
            <div style={{ width: '24px', height: '24px', backgroundColor: secondary, borderRadius: '4px', border: '1px solid #e2e8f0' }}></div>
            <div style={{ width: '24px', height: '24px', backgroundColor: accent, borderRadius: '4px', border: '1px solid #e2e8f0' }}></div>
        </div>
    );

    return (
        <div style={{ marginTop: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 className={styles.cardTitle}>Theme Management</h3>
                <button 
                    className={styles.actionButtonPrimary} 
                    onClick={() => setShowAddForm(!showAddForm)}
                >
                    <Plus size={16} style={{ marginRight: '8px' }} />
                    {showAddForm ? 'Cancel' : 'Add New Theme'}
                </button>
            </div>

            {/* Add Form */}
            {showAddForm && (
                <div className={styles.card} style={{ marginBottom: '1rem', padding: '1.5rem' }}>
                    <h4 style={{ marginBottom: '1rem' }}>Create New Theme</h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                        <input 
                            placeholder="Theme Name" 
                            value={newTheme.name}
                            onChange={e => setNewTheme({...newTheme, name: e.target.value})}
                            style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                        />
                        <select 
                            value={newTheme.fontFamily}
                            onChange={e => setNewTheme({...newTheme, fontFamily: e.target.value})}
                            style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                        >
                            <option value="Inter">Inter</option>
                            <option value="Roboto">Roboto</option>
                            <option value="Poppins">Poppins</option>
                            <option value="Montserrat">Montserrat</option>
                            <option value="Open Sans">Open Sans</option>
                        </select>
                        
                        <div>
                            <label style={{ fontSize: '0.875rem', color: '#4a5568', marginBottom: '0.5rem', display: 'block' }}>Primary Color</label>
                            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                <input 
                                    type="color" 
                                    value={newTheme.primaryColor}
                                    onChange={e => setNewTheme({...newTheme, primaryColor: e.target.value})}
                                    style={{ width: '40px', height: '40px', cursor: 'pointer' }}
                                />
                                <input 
                                    value={newTheme.primaryColor}
                                    onChange={e => setNewTheme({...newTheme, primaryColor: e.target.value})}
                                    style={{ flex: 1, padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                                />
                            </div>
                        </div>
                        
                        <div>
                            <label style={{ fontSize: '0.875rem', color: '#4a5568', marginBottom: '0.5rem', display: 'block' }}>Secondary Color</label>
                            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                <input 
                                    type="color" 
                                    value={newTheme.secondaryColor}
                                    onChange={e => setNewTheme({...newTheme, secondaryColor: e.target.value})}
                                    style={{ width: '40px', height: '40px', cursor: 'pointer' }}
                                />
                                <input 
                                    value={newTheme.secondaryColor}
                                    onChange={e => setNewTheme({...newTheme, secondaryColor: e.target.value})}
                                    style={{ flex: 1, padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                                />
                            </div>
                        </div>
                        
                        <div>
                            <label style={{ fontSize: '0.875rem', color: '#4a5568', marginBottom: '0.5rem', display: 'block' }}>Accent Color</label>
                            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                <input 
                                    type="color" 
                                    value={newTheme.accentColor}
                                    onChange={e => setNewTheme({...newTheme, accentColor: e.target.value})}
                                    style={{ width: '40px', height: '40px', cursor: 'pointer' }}
                                />
                                <input 
                                    value={newTheme.accentColor}
                                    onChange={e => setNewTheme({...newTheme, accentColor: e.target.value})}
                                    style={{ flex: 1, padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                                />
                            </div>
                        </div>
                        
                        <select 
                            value={newTheme.borderRadius}
                            onChange={e => setNewTheme({...newTheme, borderRadius: e.target.value})}
                            style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                        >
                            <option value="0rem">Sharp (0rem)</option>
                            <option value="0.25rem">Small (0.25rem)</option>
                            <option value="0.5rem">Medium (0.5rem)</option>
                            <option value="0.75rem">Large (0.75rem)</option>
                            <option value="1rem">Extra Large (1rem)</option>
                        </select>

                        <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                            <button 
                                className={styles.actionButtonCancel}
                                onClick={() => setShowAddForm(false)}
                            >
                                Cancel
                            </button>
                            <button 
                                className={styles.actionButtonSave}
                                onClick={handleAddTheme}
                                style={{ backgroundColor: '#48bb78', color: 'white', padding: '0.5rem 1rem', borderRadius: '0.375rem', border: 'none', cursor: 'pointer' }}
                            >
                                <Save size={16} style={{ marginRight: '8px' }} />
                                Create Theme
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Theme Preview Section */}
            <div className={styles.card} style={{ marginBottom: '1rem' }}>
                <h4 style={{ marginBottom: '1rem' }}>Theme Preview</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
                    {themes.map(theme => (
                        <div 
                            key={theme.id} 
                            style={{ 
                                border: `2px solid ${theme.isActive ? theme.primaryColor : '#e2e8f0'}`, 
                                borderRadius: theme.borderRadius,
                                padding: '1rem',
                                backgroundColor: 'white',
                                fontFamily: theme.fontFamily
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                <h4 style={{ color: theme.primaryColor, margin: 0 }}>{theme.name}</h4>
                                {theme.isActive ? (
                                    <span style={{ 
                                        backgroundColor: theme.accentColor, 
                                        color: 'white', 
                                        padding: '0.25rem 0.5rem', 
                                        borderRadius: '9999px',
                                        fontSize: '0.75rem',
                                        fontWeight: '600'
                                    }}>
                                        Active
                                    </span>
                                ) : null}
                            </div>
                            
                            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                                <div style={{ flex: 1, padding: '0.75rem', backgroundColor: theme.primaryColor, color: 'white', borderRadius: '4px', textAlign: 'center' }}>
                                    Primary
                                </div>
                                <div style={{ flex: 1, padding: '0.75rem', backgroundColor: theme.secondaryColor, color: 'white', borderRadius: '4px', textAlign: 'center' }}>
                                    Secondary
                                </div>
                                <div style={{ flex: 1, padding: '0.75rem', backgroundColor: theme.accentColor, color: 'white', borderRadius: '4px', textAlign: 'center' }}>
                                    Accent
                                </div>
                            </div>
                            
                            <div style={{ fontSize: '0.875rem', color: '#4a5568' }}>
                                <div style={{ marginBottom: '0.5rem' }}>
                                    <strong>Font:</strong> {theme.fontFamily}
                                </div>
                                <div style={{ marginBottom: '0.5rem' }}>
                                    <strong>Border Radius:</strong> {theme.borderRadius}
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
                                    <button 
                                        onClick={() => activateTheme(theme.id)}
                                        style={{ 
                                            padding: '0.5rem 1rem', 
                                            backgroundColor: theme.isActive ? '#e2e8f0' : theme.primaryColor, 
                                            color: theme.isActive ? '#4a5568' : 'white',
                                            border: 'none',
                                            borderRadius: '4px',
                                            cursor: 'pointer',
                                            fontSize: '0.875rem'
                                        }}
                                    >
                                        {theme.isActive ? 'Active' : 'Activate'}
                                    </button>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <button 
                                            onClick={() => startEdit(theme)}
                                            style={{ 
                                                padding: '0.5rem', 
                                                backgroundColor: '#edf2f7', 
                                                border: 'none',
                                                borderRadius: '4px',
                                                cursor: 'pointer'
                                            }}
                                            title="Edit"
                                        >
                                            <Edit size={14} />
                                        </button>
                                        <button 
                                            onClick={() => handleDelete(theme.id)}
                                            style={{ 
                                                padding: '0.5rem', 
                                                backgroundColor: '#fed7d7', 
                                                border: 'none',
                                                borderRadius: '4px',
                                                cursor: 'pointer'
                                            }}
                                            title="Delete"
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Edit Form Modal */}
            {editingId && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000
                }}>
                    <div style={{
                        backgroundColor: 'white',
                        padding: '2rem',
                        borderRadius: '0.5rem',
                        width: '90%',
                        maxWidth: '500px',
                        maxHeight: '90vh',
                        overflowY: 'auto'
                    }}>
                        <h3 style={{ marginBottom: '1rem' }}>Edit Theme</h3>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <input 
                                placeholder="Theme Name" 
                                value={editTheme.name || ''}
                                onChange={e => setEditTheme({...editTheme, name: e.target.value})}
                                style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                            />
                            
                            <div>
                                <label style={{ fontSize: '0.875rem', color: '#4a5568', marginBottom: '0.5rem', display: 'block' }}>Primary Color</label>
                                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                    <input 
                                        type="color" 
                                        value={editTheme.primaryColor || '#3b82f6'}
                                        onChange={e => setEditTheme({...editTheme, primaryColor: e.target.value})}
                                        style={{ width: '40px', height: '40px', cursor: 'pointer' }}
                                    />
                                    <input 
                                        value={editTheme.primaryColor || ''}
                                        onChange={e => setEditTheme({...editTheme, primaryColor: e.target.value})}
                                        style={{ flex: 1, padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                                    />
                                </div>
                            </div>
                            
                            <div>
                                <label style={{ fontSize: '0.875rem', color: '#4a5568', marginBottom: '0.5rem', display: 'block' }}>Secondary Color</label>
                                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                    <input 
                                        type="color" 
                                        value={editTheme.secondaryColor || '#1e40af'}
                                        onChange={e => setEditTheme({...editTheme, secondaryColor: e.target.value})}
                                        style={{ width: '40px', height: '40px', cursor: 'pointer' }}
                                    />
                                    <input 
                                        value={editTheme.secondaryColor || ''}
                                        onChange={e => setEditTheme({...editTheme, secondaryColor: e.target.value})}
                                        style={{ flex: 1, padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                                    />
                                </div>
                            </div>
                            
                            <div>
                                <label style={{ fontSize: '0.875rem', color: '#4a5568', marginBottom: '0.5rem', display: 'block' }}>Accent Color</label>
                                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                    <input 
                                        type="color" 
                                        value={editTheme.accentColor || '#60a5fa'}
                                        onChange={e => setEditTheme({...editTheme, accentColor: e.target.value})}
                                        style={{ width: '40px', height: '40px', cursor: 'pointer' }}
                                    />
                                    <input 
                                        value={editTheme.accentColor || ''}
                                        onChange={e => setEditTheme({...editTheme, accentColor: e.target.value})}
                                        style={{ flex: 1, padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                                    />
                                </div>
                            </div>
                            
                            <select 
                                value={editTheme.fontFamily || 'Inter'}
                                onChange={e => setEditTheme({...editTheme, fontFamily: e.target.value})}
                                style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                            >
                                <option value="Inter">Inter</option>
                                <option value="Roboto">Roboto</option>
                                <option value="Poppins">Poppins</option>
                                <option value="Montserrat">Montserrat</option>
                                <option value="Open Sans">Open Sans</option>
                            </select>
                            
                            <select 
                                value={editTheme.borderRadius || '0.5rem'}
                                onChange={e => setEditTheme({...editTheme, borderRadius: e.target.value})}
                                style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                            >
                                <option value="0rem">Sharp (0rem)</option>
                                <option value="0.25rem">Small (0.25rem)</option>
                                <option value="0.5rem">Medium (0.5rem)</option>
                                <option value="0.75rem">Large (0.75rem)</option>
                                <option value="1rem">Extra Large (1rem)</option>
                            </select>
                            
                            <select 
                                value={editTheme.status || 'Inactive'}
                                onChange={e => setEditTheme({...editTheme, status: e.target.value})}
                                style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                            >
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                            </select>
                            
                            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
                                <button 
                                    className={styles.actionButtonCancel}
                                    onClick={cancelEdit}
                                >
                                    Cancel
                                </button>
                                <button 
                                    className={styles.actionButtonSave}
                                    onClick={saveEdit}
                                    style={{ backgroundColor: '#48bb78', color: 'white', padding: '0.5rem 1rem', borderRadius: '0.375rem', border: 'none', cursor: 'pointer' }}
                                >
                                    <Save size={16} style={{ marginRight: '8px' }} />
                                    Save Changes
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

// --- FRONTEND MANAGEMENT COMPONENT ---
const FrontendManagement = () => {
    const [activeSection, setActiveSection] = React.useState(null);

    const renderSection = () => {
        switch(activeSection) {
            case 'Manage Theme':
                return <ManageTheme />;
            case 'hiring':
                return <HiringSectionManagement />;
            case 'authenticity':
                return <AuthenticityHiringSectionManagement />;
            case 'mobile':
                return <MobileSectionManagement />;
            case 'gamification':
                return <GamificationSectionManagement />;
            case 'testimonials':
                return <TestimonialsSectionManagement />;
            default:
                return (
                    <div className={styles.card}>
                        <p>Select a section to manage its content</p>
                    </div>
                );
        }
    };

    return (
        <div className={styles.dashboardContainer}>
            <h2 className={styles.sectionTitle}>Frontend Content Management</h2>
            
            <div className={styles.card}>
                <p style={{ color: "black" }}>Manage frontend components and sections</p>
                <div style={{ marginTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <button 
                        className={styles.actionButtonPrimary} 
                        onClick={() => setActiveSection(activeSection === 'Manage Theme' ? null : 'Manage Theme')}
                    >
                        {activeSection === 'Manage Theme' ? '← Back' : 'Manage Theme'}
                    </button>
                    <button 
                        className={styles.actionButtonPrimary} 
                        onClick={() => setActiveSection(activeSection === 'hiring' ? null : 'hiring')}
                    >
                        {activeSection === 'hiring' ? '← Back' : 'Hiring Section'}
                    </button>
                    <button 
                        className={styles.actionButtonPrimary} 
                        onClick={() => setActiveSection(activeSection === 'authenticity' ? null : 'authenticity')}
                    >
                        {activeSection === 'authenticity' ? '← Back' : 'Authenticity Hiring Section'}
                    </button>
                    <button 
                        className={styles.actionButtonPrimary} 
                        onClick={() => setActiveSection(activeSection === 'mobile' ? null : 'mobile')}
                    >
                        {activeSection === 'mobile' ? '← Back' : 'Mobile Section'}
                    </button>
                    <button 
                        className={styles.actionButtonPrimary} 
                        onClick={() => setActiveSection(activeSection === 'gamification' ? null : 'gamification')}
                    >
                        {activeSection === 'gamification' ? '← Back' : 'Gamification Section'}
                    </button>
                    <button 
                        className={styles.actionButtonPrimary} 
                        onClick={() => setActiveSection(activeSection === 'testimonials' ? null : 'testimonials')}
                    >
                        {activeSection === 'testimonials' ? '← Back' : 'Testimonials Section'}
                    </button>
                </div>
            </div>

            {renderSection()}
        </div>
    );
};

// --- HIRING SECTION MANAGEMENT ---
const HiringSectionManagement = () => {
    const [hiringData, setHiringData] = React.useState([
        { id: 1, title: "Fast Hiring Process", description: "Get hired in days, not months", icons: "⚡", status: "Active" },
        { id: 2, title: "Verified Companies", description: "Work with trusted employers", icons: "✅", status: "Active" },
        { id: 3, title: "AI Matching", description: "Smart job-candidate pairing", icons: "🤖", status: "Inactive" }
    ]);

    const [showAddForm, setShowAddForm] = React.useState(false);
    const [editingId, setEditingId] = React.useState(null);
    const [newItem, setNewItem] = React.useState({ title: '', description: '', icons: '', status: 'Active' });
    const [editItem, setEditItem] = React.useState({});

    const handleAdd = () => {
        const newId = hiringData.length > 0 ? Math.max(...hiringData.map(item => item.id)) + 1 : 1;
        setHiringData([...hiringData, { ...newItem, id: newId }]);
        setNewItem({ title: '', description: '', icons: '', status: 'Active' });
        setShowAddForm(false);
    };

    const startEdit = (item) => {
        setEditingId(item.id);
        setEditItem({ ...item });
    };

    const saveEdit = () => {
        setHiringData(hiringData.map(item => 
            item.id === editingId ? { ...editItem, id: editingId } : item
        ));
        setEditingId(null);
        setEditItem({});
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditItem({});
    };

    const handleDelete = (id) => {
        if (window.confirm('Delete this item?')) {
            setHiringData(hiringData.filter(item => item.id !== id));
        }
    };

    return (
        <div style={{ marginTop: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 className={styles.cardTitle}>Hiring Section Content</h3>
                <button 
                    className={styles.actionButtonPrimary} 
                    onClick={() => setShowAddForm(!showAddForm)}
                >
                    <Plus size={16} style={{ marginRight: '8px' }} />
                    {showAddForm ? 'Cancel' : 'Add Item'}
                </button>
            </div>

            {/* Add Form */}
            {showAddForm && (
                <div className={styles.card} style={{ marginBottom: '1rem', padding: '1.5rem' }}>
                    <h4 style={{ marginBottom: '1rem' }}>Add New Hiring Section Item</h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                        <input 
                            placeholder="Title" 
                            value={newItem.title}
                            onChange={e => setNewItem({...newItem, title: e.target.value})}
                            style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                        />
                        <input 
                            placeholder="Icons (emoji)" 
                            value={newItem.icons}
                            onChange={e => setNewItem({...newItem, icons: e.target.value})}
                            style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                        />
                        <select 
                            value={newItem.status}
                            onChange={e => setNewItem({...newItem, status: e.target.value})}
                            style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                        >
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                        </select>
                        <textarea 
                            placeholder="Description" 
                            value={newItem.description}
                            onChange={e => setNewItem({...newItem, description: e.target.value})}
                            style={{ gridColumn: '1 / -1', padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem', minHeight: '80px' }}
                            rows={3}
                        />
                        <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                            <button 
                                className={styles.actionButtonCancel}
                                onClick={() => setShowAddForm(false)}
                            >
                                Cancel
                            </button>
                            <button 
                                className={styles.actionButtonSave}
                                onClick={handleAdd}
                                style={{ backgroundColor: '#48bb78', color: 'white', padding: '0.5rem 1rem', borderRadius: '0.375rem', border: 'none', cursor: 'pointer' }}
                            >
                                <Save size={16} style={{ marginRight: '8px' }} />
                                Add Item
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Table */}
            <div className={styles.card}>
                <div className={styles.tableWrapper}>
                    <table className={styles.dataTablet}>
                        <thead className={styles.tableHead}>
                            <tr>
                                <th className={styles.tableHeader}>Title</th>
                                <th className={styles.tableHeader}>Description</th>
                                <th className={styles.tableHeader}>Icons</th>
                                <th className={styles.tableHeader}>Status</th>
                                <th className={`${styles.tableHeader} ${styles.tableHeaderActions}`}>Actions</th>
                            </tr>
                        </thead>
                        <tbody className={styles.tableBody}>
                            {hiringData.map(item => (
                                <tr key={item.id} className={styles.tableRow}>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <input 
                                                value={editItem.title || ''} 
                                                onChange={e => setEditItem({...editItem, title: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%' }}
                                            />
                                        ) : item.title}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <textarea 
                                                value={editItem.description || ''} 
                                                onChange={e => setEditItem({...editItem, description: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%', minHeight: '60px' }}
                                                rows={2}
                                            />
                                        ) : item.description}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <input 
                                                value={editItem.icons || ''} 
                                                onChange={e => setEditItem({...editItem, icons: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%' }}
                                            />
                                        ) : (
                                            <span style={{ fontSize: '1.5rem' }}>{item.icons}</span>
                                        )}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <select 
                                                value={editItem.status || ''} 
                                                onChange={e => setEditItem({...editItem, status: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%' }}
                                            >
                                                <option value="Active">Active</option>
                                                <option value="Inactive">Inactive</option>
                                            </select>
                                        ) : (
                                            <StatusBadge status={item.status} type="job" />
                                        )}
                                    </td>
                                    <td className={`${styles.tableData} ${styles.tableDataActions}`}>
                                        {editingId === item.id ? (
                                            <>
                                                <button 
                                                    className={styles.actionButtonSave} 
                                                    onClick={saveEdit}
                                                    style={{ marginRight: '8px', backgroundColor: '#48bb78', color: 'white', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', border: 'none', cursor: 'pointer' }}
                                                >
                                                    <Save size={14} />
                                                </button>
                                                <button 
                                                    className={styles.actionButtonCancel} 
                                                    onClick={cancelEdit}
                                                    style={{ backgroundColor: '#e53e3e', color: 'white', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', border: 'none', cursor: 'pointer' }}
                                                >
                                                    <XCircle size={14} />
                                                </button>
                                            </>
                                        ) : (
                                            <>
                                                <button 
                                                    className={styles.actionButtonEdit} 
                                                    title="Edit" 
                                                    onClick={() => startEdit(item)}
                                                    style={{ marginRight: '8px' }}
                                                >
                                                    <Edit className={styles.actionIcon} />
                                                </button>
                                                <button 
                                                    className={styles.actionButtonDelete} 
                                                    title="Delete" 
                                                    onClick={() => handleDelete(item.id)}
                                                >
                                                    <Trash2 className={styles.actionIcon} />
                                                </button>
                                            </>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

// --- AUTHENTICITY HIRING SECTION MANAGEMENT ---
const AuthenticityHiringSectionManagement = () => {
    const [authData, setAuthData] = React.useState([
        { id: 1, title: "Background Verification", description: "All employers are thoroughly vetted", icons: "🔍", status: "Active" },
        { id: 2, title: "Secure Payments", description: "Guaranteed salary payments", icons: "💰", status: "Active" },
        { id: 3, title: "Privacy Protected", description: "Your data is safe with us", icons: "🔒", status: "Active" }
    ]);

    const [showAddForm, setShowAddForm] = React.useState(false);
    const [editingId, setEditingId] = React.useState(null);
    const [newItem, setNewItem] = React.useState({ title: '', description: '', icons: '', status: 'Active' });
    const [editItem, setEditItem] = React.useState({});

    const handleAdd = () => {
        const newId = authData.length > 0 ? Math.max(...authData.map(item => item.id)) + 1 : 1;
        setAuthData([...authData, { ...newItem, id: newId }]);
        setNewItem({ title: '', description: '', icons: '', status: 'Active' });
        setShowAddForm(false);
    };

    const startEdit = (item) => {
        setEditingId(item.id);
        setEditItem({ ...item });
    };

    const saveEdit = () => {
        setAuthData(authData.map(item => 
            item.id === editingId ? { ...editItem, id: editingId } : item
        ));
        setEditingId(null);
        setEditItem({});
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditItem({});
    };

    const handleDelete = (id) => {
        if (window.confirm('Delete this item?')) {
            setAuthData(authData.filter(item => item.id !== id));
        }
    };

    return (
        <div style={{ marginTop: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 className={styles.cardTitle}>Authenticity Hiring Section Content</h3>
                <button 
                    className={styles.actionButtonPrimary} 
                    onClick={() => setShowAddForm(!showAddForm)}
                >
                    <Plus size={16} style={{ marginRight: '8px' }} />
                    {showAddForm ? 'Cancel' : 'Add Item'}
                </button>
            </div>

            {/* Add Form */}
            {showAddForm && (
                <div className={styles.card} style={{ marginBottom: '1rem', padding: '1.5rem' }}>
                    <h4 style={{ marginBottom: '1rem' }}>Add New Authenticity Item</h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                        <input 
                            placeholder="Title" 
                            value={newItem.title}
                            onChange={e => setNewItem({...newItem, title: e.target.value})}
                            style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                        />
                        <input 
                            placeholder="Icons (emoji)" 
                            value={newItem.icons}
                            onChange={e => setNewItem({...newItem, icons: e.target.value})}
                            style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                        />
                        <select 
                            value={newItem.status}
                            onChange={e => setNewItem({...newItem, status: e.target.value})}
                            style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                        >
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                        </select>
                        <textarea 
                            placeholder="Description" 
                            value={newItem.description}
                            onChange={e => setNewItem({...newItem, description: e.target.value})}
                            style={{ gridColumn: '1 / -1', padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem', minHeight: '80px' }}
                            rows={3}
                        />
                        <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                            <button 
                                className={styles.actionButtonCancel}
                                onClick={() => setShowAddForm(false)}
                            >
                                Cancel
                            </button>
                            <button 
                                className={styles.actionButtonSave}
                                onClick={handleAdd}
                                style={{ backgroundColor: '#48bb78', color: 'white', padding: '0.5rem 1rem', borderRadius: '0.375rem', border: 'none', cursor: 'pointer' }}
                            >
                                <Save size={16} style={{ marginRight: '8px' }} />
                                Add Item
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Table */}
            <div className={styles.card}>
                <div className={styles.tableWrapper}>
                    <table className={styles.dataTablet}>
                        <thead className={styles.tableHead}>
                            <tr>
                                <th className={styles.tableHeader}>Title</th>
                                <th className={styles.tableHeader}>Description</th>
                                <th className={styles.tableHeader}>Icons</th>
                                <th className={styles.tableHeader}>Status</th>
                                <th className={`${styles.tableHeader} ${styles.tableHeaderActions}`}>Actions</th>
                            </tr>
                        </thead>
                        <tbody className={styles.tableBody}>
                            {authData.map(item => (
                                <tr key={item.id} className={styles.tableRow}>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <input 
                                                value={editItem.title || ''} 
                                                onChange={e => setEditItem({...editItem, title: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%' }}
                                            />
                                        ) : item.title}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <textarea 
                                                value={editItem.description || ''} 
                                                onChange={e => setEditItem({...editItem, description: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%', minHeight: '60px' }}
                                                rows={2}
                                            />
                                        ) : item.description}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <input 
                                                value={editItem.icons || ''} 
                                                onChange={e => setEditItem({...editItem, icons: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%' }}
                                            />
                                        ) : (
                                            <span style={{ fontSize: '1.5rem' }}>{item.icons}</span>
                                        )}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <select 
                                                value={editItem.status || ''} 
                                                onChange={e => setEditItem({...editItem, status: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%' }}
                                            >
                                                <option value="Active">Active</option>
                                                <option value="Inactive">Inactive</option>
                                            </select>
                                        ) : (
                                            <StatusBadge status={item.status} type="job" />
                                        )}
                                    </td>
                                    <td className={`${styles.tableData} ${styles.tableDataActions}`}>
                                        {editingId === item.id ? (
                                            <>
                                                <button 
                                                    className={styles.actionButtonSave} 
                                                    onClick={saveEdit}
                                                    style={{ marginRight: '8px', backgroundColor: '#48bb78', color: 'white', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', border: 'none', cursor: 'pointer' }}
                                                >
                                                    <Save size={14} />
                                                </button>
                                                <button 
                                                    className={styles.actionButtonCancel} 
                                                    onClick={cancelEdit}
                                                    style={{ backgroundColor: '#e53e3e', color: 'white', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', border: 'none', cursor: 'pointer' }}
                                                >
                                                    <XCircle size={14} />
                                                </button>
                                            </>
                                        ) : (
                                            <>
                                                <button 
                                                    className={styles.actionButtonEdit} 
                                                    title="Edit" 
                                                    onClick={() => startEdit(item)}
                                                    style={{ marginRight: '8px' }}
                                                >
                                                    <Edit className={styles.actionIcon} />
                                                </button>
                                                <button 
                                                    className={styles.actionButtonDelete} 
                                                    title="Delete" 
                                                    onClick={() => handleDelete(item.id)}
                                                >
                                                    <Trash2 className={styles.actionIcon} />
                                                </button>
                                            </>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

// --- MOBILE SECTION MANAGEMENT ---
const MobileSectionManagement = () => {
    const [mobileData, setMobileData] = React.useState([
        { 
            id: 1, 
            title: "Mobile App", 
            subtitle: "Hire on the Go", 
            description: "Access jobs anytime, anywhere with our mobile app",
            image: "/mobile-app.jpg", 
            caption: "Download Now", 
            icons: "📱", 
            status: "Active" 
        }
    ]);

    const [showAddForm, setShowAddForm] = React.useState(false);
    const [editingId, setEditingId] = React.useState(null);
    const [newItem, setNewItem] = React.useState({ 
        title: '', 
        subtitle: '', 
        description: '', 
        image: '', 
        caption: '', 
        icons: '', 
        status: 'Active' 
    });
    const [editItem, setEditItem] = React.useState({});

    const handleAdd = () => {
        const newId = mobileData.length > 0 ? Math.max(...mobileData.map(item => item.id)) + 1 : 1;
        setMobileData([...mobileData, { ...newItem, id: newId }]);
        setNewItem({ 
            title: '', 
            subtitle: '', 
            description: '', 
            image: '', 
            caption: '', 
            icons: '', 
            status: 'Active' 
        });
        setShowAddForm(false);
    };

    const startEdit = (item) => {
        setEditingId(item.id);
        setEditItem({ ...item });
    };

    const saveEdit = () => {
        setMobileData(mobileData.map(item => 
            item.id === editingId ? { ...editItem, id: editingId } : item
        ));
        setEditingId(null);
        setEditItem({});
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditItem({});
    };

    const handleDelete = (id) => {
        if (window.confirm('Delete this item?')) {
            setMobileData(mobileData.filter(item => item.id !== id));
        }
    };

    return (
        <div style={{ marginTop: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 className={styles.cardTitle}>Mobile Section Content</h3>
                <button 
                    className={styles.actionButtonPrimary} 
                    onClick={() => setShowAddForm(!showAddForm)}
                >
                    <Plus size={16} style={{ marginRight: '8px' }} />
                    {showAddForm ? 'Cancel' : 'Add Item'}
                </button>
            </div>

            {/* Add Form */}
            {showAddForm && (
                <div className={styles.card} style={{ marginBottom: '1rem', padding: '1.5rem' }}>
                    <h4 style={{ marginBottom: '1rem' }}>Add New Mobile Section Item</h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                        <input 
                            placeholder="Title" 
                            value={newItem.title}
                            onChange={e => setNewItem({...newItem, title: e.target.value})}
                            style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                        />
                        <input 
                            placeholder="Subtitle" 
                            value={newItem.subtitle}
                            onChange={e => setNewItem({...newItem, subtitle: e.target.value})}
                            style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                        />
                        <input 
                            placeholder="Image URL" 
                            value={newItem.image}
                            onChange={e => setNewItem({...newItem, image: e.target.value})}
                            style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                        />
                        <input 
                            placeholder="Caption" 
                            value={newItem.caption}
                            onChange={e => setNewItem({...newItem, caption: e.target.value})}
                            style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                        />
                        <input 
                            placeholder="Icons (emoji)" 
                            value={newItem.icons}
                            onChange={e => setNewItem({...newItem, icons: e.target.value})}
                            style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                        />
                        <select 
                            value={newItem.status}
                            onChange={e => setNewItem({...newItem, status: e.target.value})}
                            style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                        >
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                        </select>
                        <textarea 
                            placeholder="Description" 
                            value={newItem.description}
                            onChange={e => setNewItem({...newItem, description: e.target.value})}
                            style={{ gridColumn: '1 / -1', padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem', minHeight: '80px' }}
                            rows={3}
                        />
                        <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                            <button 
                                className={styles.actionButtonCancel}
                                onClick={() => setShowAddForm(false)}
                            >
                                Cancel
                            </button>
                            <button 
                                className={styles.actionButtonSave}
                                onClick={handleAdd}
                                style={{ backgroundColor: '#48bb78', color: 'white', padding: '0.5rem 1rem', borderRadius: '0.375rem', border: 'none', cursor: 'pointer' }}
                            >
                                <Save size={16} style={{ marginRight: '8px' }} />
                                Add Item
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Table */}
            <div className={styles.card}>
                <div className={styles.tableWrapper}>
                    <table className={styles.dataTablet} style={{ tableLayout: 'fixed' }}>
                        <thead className={styles.tableHead}>
                            <tr>
                                <th className={styles.tableHeader} style={{ width: '15%' }}>Title</th>
                                <th className={styles.tableHeader} style={{ width: '15%' }}>Subtitle</th>
                                <th className={styles.tableHeader} style={{ width: '20%' }}>Description</th>
                                <th className={styles.tableHeader} style={{ width: '15%' }}>Image</th>
                                <th className={styles.tableHeader} style={{ width: '10%' }}>Caption</th>
                                <th className={styles.tableHeader} style={{ width: '10%' }}>Icons</th>
                                <th className={styles.tableHeader} style={{ width: '10%' }}>Status</th>
                                <th className={`${styles.tableHeader} ${styles.tableHeaderActions}`} style={{ width: '15%' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody className={styles.tableBody}>
                            {mobileData.map(item => (
                                <tr key={item.id} className={styles.tableRow}>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <input 
                                                value={editItem.title || ''} 
                                                onChange={e => setEditItem({...editItem, title: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%' }}
                                            />
                                        ) : item.title}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <input 
                                                value={editItem.subtitle || ''} 
                                                onChange={e => setEditItem({...editItem, subtitle: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%' }}
                                            />
                                        ) : item.subtitle}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <textarea 
                                                value={editItem.description || ''} 
                                                onChange={e => setEditItem({...editItem, description: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%', minHeight: '60px' }}
                                                rows={2}
                                            />
                                        ) : (
                                            <div style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                {item.description}
                                            </div>
                                        )}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <input 
                                                value={editItem.image || ''} 
                                                onChange={e => setEditItem({...editItem, image: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%' }}
                                                placeholder="Image URL"
                                            />
                                        ) : (
                                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                                <ImageIcon size={16} style={{ marginRight: '8px', opacity: 0.7 }} />
                                                {item.image ? 'Image Set' : 'No Image'}
                                            </div>
                                        )}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <input 
                                                value={editItem.caption || ''} 
                                                onChange={e => setEditItem({...editItem, caption: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%' }}
                                            />
                                        ) : item.caption}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <input 
                                                value={editItem.icons || ''} 
                                                onChange={e => setEditItem({...editItem, icons: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%' }}
                                            />
                                        ) : (
                                            <span style={{ fontSize: '1.5rem' }}>{item.icons}</span>
                                        )}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <select 
                                                value={editItem.status || ''} 
                                                onChange={e => setEditItem({...editItem, status: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%' }}
                                            >
                                                <option value="Active">Active</option>
                                                <option value="Inactive">Inactive</option>
                                            </select>
                                        ) : (
                                            <StatusBadge status={item.status} type="job" />
                                        )}
                                    </td>
                                    <td className={`${styles.tableData} ${styles.tableDataActions}`}>
                                        {editingId === item.id ? (
                                            <>
                                                <button 
                                                    className={styles.actionButtonSave} 
                                                    onClick={saveEdit}
                                                    style={{ marginRight: '8px', backgroundColor: '#48bb78', color: 'white', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', border: 'none', cursor: 'pointer' }}
                                                >
                                                    <Save size={14} />
                                                </button>
                                                <button 
                                                    className={styles.actionButtonCancel} 
                                                    onClick={cancelEdit}
                                                    style={{ backgroundColor: '#e53e3e', color: 'white', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', border: 'none', cursor: 'pointer' }}
                                                >
                                                    <XCircle size={14} />
                                                </button>
                                            </>
                                        ) : (
                                            <>
                                                <button 
                                                    className={styles.actionButtonEdit} 
                                                    title="Edit" 
                                                    onClick={() => startEdit(item)}
                                                    style={{ marginRight: '8px' }}
                                                >
                                                    <Edit className={styles.actionIcon} />
                                                </button>
                                                <button 
                                                    className={styles.actionButtonDelete} 
                                                    title="Delete" 
                                                    onClick={() => handleDelete(item.id)}
                                                >
                                                    <Trash2 className={styles.actionIcon} />
                                                </button>
                                            </>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

// --- GAMIFICATION SECTION MANAGEMENT ---
const GamificationSectionManagement = () => {
    const [gameData, setGameData] = React.useState([
        { 
            id: 1, 
            title: "Level Up", 
            subtitle: "Earn Badges", 
            name: "Achievement System", 
            desc: "Complete tasks to earn badges and level up", 
            icons: "🏆", 
            status: "Active" 
        },
        { 
            id: 2, 
            title: "Challenges", 
            subtitle: "Daily Tasks", 
            name: "Daily Challenges", 
            desc: "Complete daily challenges for rewards", 
            icons: "🎯", 
            status: "Active" 
        }
    ]);

    const [showAddForm, setShowAddForm] = React.useState(false);
    const [editingId, setEditingId] = React.useState(null);
    const [newItem, setNewItem] = React.useState({ 
        title: '', 
        subtitle: '', 
        name: '', 
        desc: '', 
        icons: '', 
        status: 'Active' 
    });
    const [editItem, setEditItem] = React.useState({});

    const handleAdd = () => {
        const newId = gameData.length > 0 ? Math.max(...gameData.map(item => item.id)) + 1 : 1;
        setGameData([...gameData, { ...newItem, id: newId }]);
        setNewItem({ 
            title: '', 
            subtitle: '', 
            name: '', 
            desc: '', 
            icons: '', 
            status: 'Active' 
        });
        setShowAddForm(false);
    };

    const startEdit = (item) => {
        setEditingId(item.id);
        setEditItem({ ...item });
    };

    const saveEdit = () => {
        setGameData(gameData.map(item => 
            item.id === editingId ? { ...editItem, id: editingId } : item
        ));
        setEditingId(null);
        setEditItem({});
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditItem({});
    };

    const handleDelete = (id) => {
        if (window.confirm('Delete this item?')) {
            setGameData(gameData.filter(item => item.id !== id));
        }
    };

    return (
        <div style={{ marginTop: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 className={styles.cardTitle}>Gamification Section Content</h3>
                <button 
                    className={styles.actionButtonPrimary} 
                    onClick={() => setShowAddForm(!showAddForm)}
                >
                    <Plus size={16} style={{ marginRight: '8px' }} />
                    {showAddForm ? 'Cancel' : 'Add Item'}
                </button>
            </div>

            {/* Add Form */}
            {showAddForm && (
                <div className={styles.card} style={{ marginBottom: '1rem', padding: '1.5rem' }}>
                    <h4 style={{ marginBottom: '1rem' }}>Add New Gamification Item</h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                        <input 
                            placeholder="Title" 
                            value={newItem.title}
                            onChange={e => setNewItem({...newItem, title: e.target.value})}
                            style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                        />
                        <input 
                            placeholder="Subtitle" 
                            value={newItem.subtitle}
                            onChange={e => setNewItem({...newItem, subtitle: e.target.value})}
                            style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                        />
                        <input 
                            placeholder="Name" 
                            value={newItem.name}
                            onChange={e => setNewItem({...newItem, name: e.target.value})}
                            style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                        />
                        <input 
                            placeholder="Icons (emoji)" 
                            value={newItem.icons}
                            onChange={e => setNewItem({...newItem, icons: e.target.value})}
                            style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                        />
                        <select 
                            value={newItem.status}
                            onChange={e => setNewItem({...newItem, status: e.target.value})}
                            style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                        >
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                        </select>
                        <textarea 
                            placeholder="Description" 
                            value={newItem.desc}
                            onChange={e => setNewItem({...newItem, desc: e.target.value})}
                            style={{ gridColumn: '1 / -1', padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem', minHeight: '80px' }}
                            rows={3}
                        />
                        <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                            <button 
                                className={styles.actionButtonCancel}
                                onClick={() => setShowAddForm(false)}
                            >
                                Cancel
                            </button>
                            <button 
                                className={styles.actionButtonSave}
                                onClick={handleAdd}
                                style={{ backgroundColor: '#48bb78', color: 'white', padding: '0.5rem 1rem', borderRadius: '0.375rem', border: 'none', cursor: 'pointer' }}
                            >
                                <Save size={16} style={{ marginRight: '8px' }} />
                                Add Item
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Table */}
            <div className={styles.card}>
                <div className={styles.tableWrapper}>
                    <table className={styles.dataTablet} style={{ tableLayout: 'fixed' }}>
                        <thead className={styles.tableHead}>
                            <tr>
                                <th className={styles.tableHeader} style={{ width: '15%' }}>Title</th>
                                <th className={styles.tableHeader} style={{ width: '15%' }}>Subtitle</th>
                                <th className={styles.tableHeader} style={{ width: '15%' }}>Name</th>
                                <th className={styles.tableHeader} style={{ width: '25%' }}>Description</th>
                                <th className={styles.tableHeader} style={{ width: '10%' }}>Icons</th>
                                <th className={styles.tableHeader} style={{ width: '10%' }}>Status</th>
                                <th className={`${styles.tableHeader} ${styles.tableHeaderActions}`} style={{ width: '10%' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody className={styles.tableBody}>
                            {gameData.map(item => (
                                <tr key={item.id} className={styles.tableRow}>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <input 
                                                value={editItem.title || ''} 
                                                onChange={e => setEditItem({...editItem, title: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%' }}
                                            />
                                        ) : item.title}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <input 
                                                value={editItem.subtitle || ''} 
                                                onChange={e => setEditItem({...editItem, subtitle: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%' }}
                                            />
                                        ) : item.subtitle}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <input 
                                                value={editItem.name || ''} 
                                                onChange={e => setEditItem({...editItem, name: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%' }}
                                            />
                                        ) : item.name}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <textarea 
                                                value={editItem.desc || ''} 
                                                onChange={e => setEditItem({...editItem, desc: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%', minHeight: '60px' }}
                                                rows={2}
                                            />
                                        ) : (
                                            <div style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                {item.desc}
                                            </div>
                                        )}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <input 
                                                value={editItem.icons || ''} 
                                                onChange={e => setEditItem({...editItem, icons: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%' }}
                                            />
                                        ) : (
                                            <span style={{ fontSize: '1.5rem' }}>{item.icons}</span>
                                        )}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <select 
                                                value={editItem.status || ''} 
                                                onChange={e => setEditItem({...editItem, status: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%' }}
                                            >
                                                <option value="Active">Active</option>
                                                <option value="Inactive">Inactive</option>
                                            </select>
                                        ) : (
                                            <StatusBadge status={item.status} type="job" />
                                        )}
                                    </td>
                                    <td className={`${styles.tableData} ${styles.tableDataActions}`}>
                                        {editingId === item.id ? (
                                            <>
                                                <button 
                                                    className={styles.actionButtonSave} 
                                                    onClick={saveEdit}
                                                    style={{ marginRight: '8px', backgroundColor: '#48bb78', color: 'white', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', border: 'none', cursor: 'pointer' }}
                                                >
                                                    <Save size={14} />
                                                </button>
                                                <button 
                                                    className={styles.actionButtonCancel} 
                                                    onClick={cancelEdit}
                                                    style={{ backgroundColor: '#e53e3e', color: 'white', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', border: 'none', cursor: 'pointer' }}
                                                >
                                                    <XCircle size={14} />
                                                </button>
                                            </>
                                        ) : (
                                            <>
                                                <button 
                                                    className={styles.actionButtonEdit} 
                                                    title="Edit" 
                                                    onClick={() => startEdit(item)}
                                                    style={{ marginRight: '8px' }}
                                                >
                                                    <Edit className={styles.actionIcon} />
                                                </button>
                                                <button 
                                                    className={styles.actionButtonDelete} 
                                                    title="Delete" 
                                                    onClick={() => handleDelete(item.id)}
                                                >
                                                    <Trash2 className={styles.actionIcon} />
                                                </button>
                                            </>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

// --- TESTIMONIALS SECTION MANAGEMENT ---
const TestimonialsSectionManagement = () => {
    const [testimonialData, setTestimonialData] = React.useState([
        { 
            id: 1, 
            name: "John Doe", 
            position: "Software Engineer at Google", 
            reviews: "This platform helped me find my dream job in just 2 weeks!", 
            stars: 5, 
            status: "Active" 
        },
        { 
            id: 2, 
            name: "Jane Smith", 
            position: "Product Manager at Microsoft", 
            reviews: "The AI matching feature is incredible. Perfect job matches every time.", 
            stars: 4, 
            status: "Active" 
        }
    ]);

    const [showAddForm, setShowAddForm] = React.useState(false);
    const [editingId, setEditingId] = React.useState(null);
    const [newItem, setNewItem] = React.useState({ 
        name: '', 
        position: '', 
        reviews: '', 
        stars: 5, 
        status: 'Active' 
    });
    const [editItem, setEditItem] = React.useState({});

    const handleAdd = () => {
        const newId = testimonialData.length > 0 ? Math.max(...testimonialData.map(item => item.id)) + 1 : 1;
        setTestimonialData([...testimonialData, { ...newItem, id: newId }]);
        setNewItem({ 
            name: '', 
            position: '', 
            reviews: '', 
            stars: 5, 
            status: 'Active' 
        });
        setShowAddForm(false);
    };

    const startEdit = (item) => {
        setEditingId(item.id);
        setEditItem({ ...item });
    };

    const saveEdit = () => {
        setTestimonialData(testimonialData.map(item => 
            item.id === editingId ? { ...editItem, id: editingId } : item
        ));
        setEditingId(null);
        setEditItem({});
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditItem({});
    };

    const handleDelete = (id) => {
        if (window.confirm('Delete this testimonial?')) {
            setTestimonialData(testimonialData.filter(item => item.id !== id));
        }
    };

    const renderStars = (count) => {
        return "⭐".repeat(count);
    };

    return (
        <div style={{ marginTop: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 className={styles.cardTitle}>Testimonials Section Content</h3>
                <button 
                    className={styles.actionButtonPrimary} 
                    onClick={() => setShowAddForm(!showAddForm)}
                >
                    <Plus size={16} style={{ marginRight: '8px' }} />
                    {showAddForm ? 'Cancel' : 'Add Testimonial'}
                </button>
            </div>

            {/* Add Form */}
            {showAddForm && (
                <div className={styles.card} style={{ marginBottom: '1rem', padding: '1.5rem' }}>
                    <h4 style={{ marginBottom: '1rem' }}>Add New Testimonial</h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                        <input 
                            placeholder="Name" 
                            value={newItem.name}
                            onChange={e => setNewItem({...newItem, name: e.target.value})}
                            style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                        />
                        <input 
                            placeholder="Position" 
                            value={newItem.position}
                            onChange={e => setNewItem({...newItem, position: e.target.value})}
                            style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                        />
                        <select 
                            value={newItem.stars}
                            onChange={e => setNewItem({...newItem, stars: parseInt(e.target.value)})}
                            style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                        >
                            <option value="1">1 Star</option>
                            <option value="2">2 Stars</option>
                            <option value="3">3 Stars</option>
                            <option value="4">4 Stars</option>
                            <option value="5">5 Stars</option>
                        </select>
                        <select 
                            value={newItem.status}
                            onChange={e => setNewItem({...newItem, status: e.target.value})}
                            style={{ padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }}
                        >
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                        </select>
                        <textarea 
                            placeholder="Review/Testimonial" 
                            value={newItem.reviews}
                            onChange={e => setNewItem({...newItem, reviews: e.target.value})}
                            style={{ gridColumn: '1 / -1', padding: '0.75rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem', minHeight: '100px' }}
                            rows={4}
                        />
                        <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                            <button 
                                className={styles.actionButtonCancel}
                                onClick={() => setShowAddForm(false)}
                            >
                                Cancel
                            </button>
                            <button 
                                className={styles.actionButtonSave}
                                onClick={handleAdd}
                                style={{ backgroundColor: '#48bb78', color: 'white', padding: '0.5rem 1rem', borderRadius: '0.375rem', border: 'none', cursor: 'pointer' }}
                            >
                                <Save size={16} style={{ marginRight: '8px' }} />
                                Add Testimonial
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Table */}
            <div className={styles.card}>
                <div className={styles.tableWrapper}>
                    <table className={styles.dataTablet} style={{ tableLayout: 'fixed' }}>
                        <thead className={styles.tableHead}>
                            <tr>
                                <th className={styles.tableHeader} style={{ width: '15%' }}>Name</th>
                                <th className={styles.tableHeader} style={{ width: '20%' }}>Position</th>
                                <th className={styles.tableHeader} style={{ width: '35%' }}>Review</th>
                                <th className={styles.tableHeader} style={{ width: '15%' }}>Stars</th>
                                <th className={styles.tableHeader} style={{ width: '10%' }}>Status</th>
                                <th className={`${styles.tableHeader} ${styles.tableHeaderActions}`} style={{ width: '15%' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody className={styles.tableBody}>
                            {testimonialData.map(item => (
                                <tr key={item.id} className={styles.tableRow}>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <input 
                                                value={editItem.name || ''} 
                                                onChange={e => setEditItem({...editItem, name: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%' }}
                                            />
                                        ) : item.name}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <input 
                                                value={editItem.position || ''} 
                                                onChange={e => setEditItem({...editItem, position: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%' }}
                                            />
                                        ) : item.position}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <textarea 
                                                value={editItem.reviews || ''} 
                                                onChange={e => setEditItem({...editItem, reviews: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%', minHeight: '60px' }}
                                                rows={2}
                                            />
                                        ) : (
                                            <div style={{ maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                {item.reviews.length > 100 
                                                    ? `${item.reviews.substring(0, 100)}...` 
                                                    : item.reviews}
                                            </div>
                                        )}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <select 
                                                value={editItem.stars || 5} 
                                                onChange={e => setEditItem({...editItem, stars: parseInt(e.target.value)})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%' }}
                                            >
                                                <option value="1">1 Star</option>
                                                <option value="2">2 Stars</option>
                                                <option value="3">3 Stars</option>
                                                <option value="4">4 Stars</option>
                                                <option value="5">5 Stars</option>
                                            </select>
                                        ) : (
                                            <div style={{ fontSize: '1.2rem' }}>
                                                {renderStars(item.stars)}
                                            </div>
                                        )}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingId === item.id ? (
                                            <select 
                                                value={editItem.status || ''} 
                                                onChange={e => setEditItem({...editItem, status: e.target.value})}
                                                style={{ padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.25rem', width: '100%' }}
                                            >
                                                <option value="Active">Active</option>
                                                <option value="Inactive">Inactive</option>
                                            </select>
                                        ) : (
                                            <StatusBadge status={item.status} type="job" />
                                        )}
                                    </td>
                                    <td className={`${styles.tableData} ${styles.tableDataActions}`}>
                                        {editingId === item.id ? (
                                            <>
                                                <button 
                                                    className={styles.actionButtonSave} 
                                                    onClick={saveEdit}
                                                    style={{ marginRight: '8px', backgroundColor: '#48bb78', color: 'white', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', border: 'none', cursor: 'pointer' }}
                                                >
                                                    <Save size={14} />
                                                </button>
                                                <button 
                                                    className={styles.actionButtonCancel} 
                                                    onClick={cancelEdit}
                                                    style={{ backgroundColor: '#e53e3e', color: 'white', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', border: 'none', cursor: 'pointer' }}
                                                >
                                                    <XCircle size={14} />
                                                </button>
                                            </>
                                        ) : (
                                            <>
                                                <button 
                                                    className={styles.actionButtonEdit} 
                                                    title="Edit" 
                                                    onClick={() => startEdit(item)}
                                                    style={{ marginRight: '8px' }}
                                                >
                                                    <Edit className={styles.actionIcon} />
                                                </button>
                                                <button 
                                                    className={styles.actionButtonDelete} 
                                                    title="Delete" 
                                                    onClick={() => handleDelete(item.id)}
                                                >
                                                    <Trash2 className={styles.actionIcon} />
                                                </button>
                                            </>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

// --- MAIN SECTIONS ---

// Section 1: Analytics Dashboard
const AnalyticsDashboard = ({ data }) => {
    const analytics = data?.analytics || {};
    const topCategories = data?.topCategories || [];

    // derive subtitles from backend fields (fallback to previous static text)
    const monthlyChange = analytics.monthlyChange ?? '+12% vs last month';
    const avgJobsPerDay = analytics.jobsPostedLast30Days ? Math.round(analytics.jobsPostedLast30Days / 30) : (analytics.jobsPerDay ?? 0);
    const gamificationSubtitle = analytics.gamificationSubtitle ?? 'High candidate interaction rate';

    return (
        <div className={styles.dashboardContainer}>
            <h2 className={styles.sectionTitle}>Site Performance Overview</h2>
            
            {/* Main Metrics */}
            <div className={styles.metricGrid}>
                <MetricCard 
                    title="Total Users" 
                    value={(analytics.totalUsers ?? 0).toLocaleString()} 
                    icon={Users} 
                    color="indigo" 
                    subtitle={`${analytics.activeCandidates ?? 0} Candidates | ${analytics.activeEmployers ?? 0} Employers`}
                />
                <MetricCard 
                    title="Monthly Traffic" 
                    value={(analytics.siteTraffic ?? 0).toLocaleString()} 
                    icon={BarChart} 
                    color="green" 
                    subtitle={monthlyChange}
                />
                <MetricCard 
                    title="Jobs Posted (30D)" 
                    value={analytics.jobsPostedLast30Days ?? 0} 
                    icon={Briefcase} 
                    color="yellow" 
                    subtitle={`Avg. ${avgJobsPerDay} jobs/day`}
                />
                <MetricCard 
                    title="Gamification Engaged" 
                    value={`${analytics.gamificationEngagement ?? 0}%`} 
                    icon={Zap} 
                    color="red" 
                    subtitle={gamificationSubtitle}
                />
            </div>

            {/* Top Categories */}
            <div className={styles.card}>
                <h3 className={styles.cardTitle}>Top Job Categories</h3>
                <div className={styles.categoryList}>
                    {topCategories.map((cat, index) => (
                        <div key={index} className={styles.categoryItem}>
                            <span className={styles.categoryName}>{cat.name}</span>
                            <div className={styles.categoryCountBar}>
                                <span className={styles.categoryCount}>{cat.count}</span>
                                <div className={styles.progressBarBg}>
                                    <div 
                                        className={styles.progressBar} 
                                        style={{ width: `${(cat.count / (data?.topCategoriesMax ?? 400)) * 100}%` }} // allow backend to control max
                                    ></div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// Section 2: Manage Users
const ManageUsers = ({ data, onCreate, onUpdate, onDelete, onCreateEmployer, onUpdateEmployer, onDeleteEmployer }) => {
    const candidates = data?.candidates || [];
    const employers = data?.employers || [];

    // Candidate states (existing)
    const [showAdd, setShowAdd] = React.useState(false);
    const [newCandidate, setNewCandidate] = React.useState({ name: '', email: '', status: 'Active', profileComplete: 0 });
    const [editingId, setEditingId] = React.useState(null);
    const [editCandidate, setEditCandidate] = React.useState({});

    // Employer states (new)
    const [showAddEmployer, setShowAddEmployer] = React.useState(false);
    const [newEmployer, setNewEmployer] = React.useState({ company: '', contact: '', status: 'Pending', jobsPosted: 0 });
    const [editingEmployerId, setEditingEmployerId] = React.useState(null);
    const [editEmployer, setEditEmployer] = React.useState({});

    const startEdit = (candidate) => {
        setEditingId(candidate.id);
        setEditCandidate({ ...candidate });
    };
    const cancelEdit = () => {
        setEditingId(null);
        setEditCandidate({});
    };

    const startEmployerEdit = (employer) => {
        setEditingEmployerId(employer.id);
        setEditEmployer({ ...employer });
    };
    const cancelEmployerEdit = () => {
        setEditingEmployerId(null);
        setEditEmployer({});
    };

    return (
        <div className={styles.dashboardContainer}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h2 className={styles.sectionTitle}>User Management</h2>
                <div style={{ display: 'flex', gap: 8 }}>
                    <button className={styles.actionButtonPrimary} onClick={() => setShowAdd(s => !s)}>
                        {showAdd ? 'Close' : 'Add Candidate'}
                    </button>
                    <button className={styles.actionButtonPrimary} onClick={() => setShowAddEmployer(s => !s)}>
                        {showAddEmployer ? 'Close' : 'Add Employer'}
                    </button>
                </div>
            </div>

            {/* Add Candidate Form */}
            {showAdd && (
                <div className={styles.card} style={{ marginBottom: '1rem', padding: '1rem' }}>
                    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                        <input placeholder="Name" value={newCandidate.name} onChange={e => setNewCandidate(n => ({ ...n, name: e.target.value }))} />
                        <input placeholder="Email" value={newCandidate.email} onChange={e => setNewCandidate(n => ({ ...n, email: e.target.value }))} />
                        <input placeholder="Profile %" type="number" value={newCandidate.profileComplete} onChange={e => setNewCandidate(n => ({ ...n, profileComplete: Number(e.target.value) }))} style={{ width: 100 }} />
                        <select value={newCandidate.status} onChange={e => setNewCandidate(n => ({ ...n, status: e.target.value }))}>
                            <option>Active</option>
                            <option>Suspended</option>
                            <option>Pending</option>
                        </select>
                        <button className={styles.actionButtonPrimary} onClick={() => { onCreate(newCandidate); setNewCandidate({ name: '', email: '', status: 'Active', profileComplete: 0 }); setShowAdd(false); }}>
                            Create
                        </button>
                    </div>
                </div>
            )}

            {/* Add Employer Form (new) */}
            {showAddEmployer && (
                <div className={styles.card} style={{ marginBottom: '1rem', padding: '1rem' }}>
                    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                        <input placeholder="Company" value={newEmployer.company} onChange={e => setNewEmployer(n => ({ ...n, company: e.target.value }))} />
                        <input placeholder="Contact Email" value={newEmployer.contact} onChange={e => setNewEmployer(n => ({ ...n, contact: e.target.value }))} />
                        <input placeholder="Jobs Posted" type="number" value={newEmployer.jobsPosted} onChange={e => setNewEmployer(n => ({ ...n, jobsPosted: Number(e.target.value) }))} style={{ width: 100 }} />
                        <select value={newEmployer.status} onChange={e => setNewEmployer(n => ({ ...n, status: e.target.value }))}>
                            <option>Verified</option>
                            <option>Pending</option>
                            <option>Inactive</option>
                        </select>
                        <button className={styles.actionButtonPrimary} onClick={() => { onCreateEmployer(newEmployer); setNewEmployer({ company: '', contact: '', status: 'Pending', jobsPosted: 0 }); setShowAddEmployer(false); }}>
                            Create Employer
                        </button>
                    </div>
                </div>
            )}

            {/* Candidate List */}
            <div className={styles.card}>
                <h3 className={styles.cardTitle}>Candidates List</h3>
                <div className={styles.tableWrapper}>
                    <table className={styles.dataTablet}>
                        <thead className={styles.tableHead}>
                            <tr>
                                <th className={styles.tableHeader}>ID</th>
                                <th className={styles.tableHeader}>Name / Email</th>
                                <th className={styles.tableHeader}>Profile %</th>
                                <th className={styles.tableHeader}>Status</th>
                                <th className={`${styles.tableHeader} ${styles.tableHeaderActions}`}>Actions</th>
                            </tr>
                        </thead>
                        <tbody className={styles.tableBody}>
                            {candidates.map(user => (
                                <tr key={user.id} className={styles.tableRow}>
                                    <td className={styles.tableData}>{user.id}</td>
                                    <td className={styles.tableData}>
                                        {editingId === user.id ? (
                                            <>
                                                <input value={editCandidate.name || ''} onChange={e => setEditCandidate(c => ({ ...c, name: e.target.value }))} />
                                                <div className={styles.tableSecondaryText}>
                                                    <input value={editCandidate.email || ''} onChange={e => setEditCandidate(c => ({ ...c, email: e.target.value }))} />
                                                </div>
                                            </>
                                        ) : (
                                            <>
                                                <div className={styles.tablePrimaryText}>{user.name}</div>
                                                <div className={styles.tableSecondaryText}>{user.email}</div>
                                            </>
                                        )}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingId === user.id ? (
                                            <input type="number" value={editCandidate.profileComplete ?? 0} onChange={e => setEditCandidate(c => ({ ...c, profileComplete: Number(e.target.value) }))} style={{ width: 80 }} />
                                        ) : (
                                            `${user.profileComplete ?? 0}%`
                                        )}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingId === user.id ? (
                                            <select value={editCandidate.status || ''} onChange={e => setEditCandidate(c => ({ ...c, status: e.target.value }))}>
                                                <option>Active</option>
                                                <option>Suspended</option>
                                                <option>Pending</option>
                                            </select>
                                        ) : (
                                            <StatusBadge status={user.status} type="candidate" />
                                        )}
                                    </td>
                                    <td className={`${styles.tableData} ${styles.tableDataActions}`}>
                                        {editingId === user.id ? (
                                            <>
                                                <button className={styles.actionButtonSave} onClick={() => { onUpdate(user.id, editCandidate); cancelEdit(); }}>Save</button>
                                                <button className={styles.actionButtonCancel} onClick={cancelEdit}>Cancel</button>
                                            </>
                                        ) : (
                                            <>
                                                <button className={styles.actionButtonEdit} title="Edit" onClick={() => startEdit(user)}><Edit className={styles.actionIcon} /></button>
                                                <button className={styles.actionButtonDelete} title="Delete" onClick={() => { if (window.confirm('Delete candidate?')) onDelete(user.id); }}><Trash2 className={styles.actionIcon} /></button>
                                            </>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Employer List (updated to support edit/create/delete) */}
            <div className={styles.card}>
                <h3 className={styles.cardTitle}>Employers List</h3>
                <div className={styles.tableWrapper}>
                    <table className={styles.dataTablet}>
                        <thead className={styles.tableHead}>
                            <tr>
                                <th className={styles.tableHeader}>Company</th>
                                <th className={styles.tableHeader}>Contact</th>
                                <th className={styles.tableHeader}>Jobs Posted</th>
                                <th className={styles.tableHeader}>Status</th>
                                <th className={`${styles.tableHeader} ${styles.tableHeaderActions}`}>Actions</th>
                            </tr>
                        </thead>
                        <tbody className={styles.tableBody}>
                            {employers.map(emp => (
                                <tr key={emp.id} className={styles.tableRow}>
                                    <td className={styles.tableData}>
                                        {editingEmployerId === emp.id ? (
                                            <input value={editEmployer.company || ''} onChange={e => setEditEmployer(s => ({ ...s, company: e.target.value }))} />
                                        ) : (
                                            emp.company
                                        )}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingEmployerId === emp.id ? (
                                            <input value={editEmployer.contact || ''} onChange={e => setEditEmployer(s => ({ ...s, contact: e.target.value }))} />
                                        ) : (
                                            emp.contact
                                        )}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingEmployerId === emp.id ? (
                                            <input type="number" value={editEmployer.jobsPosted ?? 0} onChange={e => setEditEmployer(s => ({ ...s, jobsPosted: Number(e.target.value) }))} style={{ width: 80 }} />
                                        ) : (
                                            emp.jobsPosted ?? 0
                                        )}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingEmployerId === emp.id ? (
                                            <select value={editEmployer.status || ''} onChange={e => setEditEmployer(s => ({ ...s, status: e.target.value }))}>
                                                <option>Verified</option>
                                                <option>Pending</option>
                                                <option>Inactive</option>
                                            </select>
                                        ) : (
                                            <StatusBadge status={emp.status} type="employer" />
                                        )}
                                    </td>
                                    <td className={`${styles.tableData} ${styles.tableDataActions}`}>
                                        {editingEmployerId === emp.id ? (
                                            <>
                                                <button className={styles.actionButtonSave} onClick={() => { onUpdateEmployer(emp.id, editEmployer); cancelEmployerEdit(); }}>Save</button>
                                                <button className={styles.actionButtonCancel} onClick={cancelEmployerEdit}>Cancel</button>
                                            </>
                                        ) : (
                                            <>
                                                <button className={styles.actionButtonEdit} title="Edit" onClick={() => startEmployerEdit(emp)}><Edit className={styles.actionIcon} /></button>
                                                <button className={styles.actionButtonDelete} title="Delete" onClick={() => { if (window.confirm('Delete employer?')) onDeleteEmployer(emp.id); }}><Trash2 className={styles.actionIcon} /></button>
                                            </>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

// Section 3: Manage Jobs
const ManageJobs = ({ data, onCreateJob, onUpdateJob, onDeleteJob }) => {
    const jobs = data?.jobs || [];

    const [showAddJob, setShowAddJob] = React.useState(false);
    const [newJob, setNewJob] = React.useState({ title: '', company: '', location: '', status: 'Active', applicants: 0 });
    const [editingJobId, setEditingJobId] = React.useState(null);
    const [editJob, setEditJob] = React.useState({});

    const startJobEdit = (job) => {
        setEditingJobId(job.id);
        setEditJob({ ...job });
    };
    const cancelJobEdit = () => {
        setEditingJobId(null);
        setEditJob({});
    };

    return (
        <div className={styles.dashboardContainer}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h2 className={styles.sectionTitle}>Job Post Management</h2>
                <button className={styles.actionButtonPrimary} onClick={() => setShowAddJob(s => !s)}>{showAddJob ? 'Close' : 'Add Job'}</button>
            </div>

            {showAddJob && (
                <div className={styles.card} style={{ marginBottom: '1rem', padding: '1rem' }}>
                    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                        <input placeholder="Title" value={newJob.title} onChange={e => setNewJob(j => ({ ...j, title: e.target.value }))} />
                        <input placeholder="Company" value={newJob.company} onChange={e => setNewJob(j => ({ ...j, company: e.target.value }))} />
                        <input placeholder="Location" value={newJob.location} onChange={e => setNewJob(j => ({ ...j, location: e.target.value }))} />
                        <input placeholder="Applicants" type="number" value={newJob.applicants} onChange={e => setNewJob(j => ({ ...j, applicants: Number(e.target.value) }))} style={{ width: 100 }} />
                        <select value={newJob.status} onChange={e => setNewJob(j => ({ ...j, status: e.target.value }))}>
                            <option>Active</option>
                            <option>Paused</option>
                            <option>Inactive</option>
                        </select>
                        <button className={styles.actionButtonPrimary} onClick={() => { onCreateJob(newJob); setNewJob({ title: '', company: '', location: '', status: 'Active', applicants: 0 }); setShowAddJob(false); }}>Create Job</button>
                    </div>
                </div>
            )}

            <div className={styles.card}>
                <h3 className={styles.cardTitle}>Live Job Listings</h3>
                <div className={styles.tableWrapper}>
                    <table className={styles.dataTablet}>
                        <thead className={styles.tableHead}>
                            <tr>
                                <th className={styles.tableHeader}>Job Title</th>
                                <th className={styles.tableHeader}>Company</th>
                                <th className={styles.tableHeader}>Applicants</th>
                                <th className={styles.tableHeader}>Status</th>
                                <th className={`${styles.tableHeader} ${styles.tableHeaderActions}`}>Actions</th>
                            </tr>
                        </thead>
                        <tbody className={styles.tableBody}>
                            {jobs.map(job => (
                                <tr key={job.id} className={styles.tableRow}>
                                    <td className={styles.tableData}>
                                        {editingJobId === job.id ? (
                                            <input value={editJob.title || ''} onChange={e => setEditJob(j => ({ ...j, title: e.target.value }))} />
                                        ) : (
                                            job.title
                                        )}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingJobId === job.id ? (
                                            <input value={editJob.company || ''} onChange={e => setEditJob(j => ({ ...j, company: e.target.value }))} />
                                        ) : (
                                            job.company
                                        )}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingJobId === job.id ? (
                                            <input type="number" value={editJob.applicants ?? 0} onChange={e => setEditJob(j => ({ ...j, applicants: Number(e.target.value) }))} style={{ width: 80 }} />
                                        ) : (
                                            job.applicants ?? 0
                                        )}
                                    </td>
                                    <td className={styles.tableData}>
                                        {editingJobId === job.id ? (
                                            <select value={editJob.status || ''} onChange={e => setEditJob(j => ({ ...j, status: e.target.value }))}>
                                                <option>Active</option>
                                                <option>Paused</option>
                                                <option>Inactive</option>
                                            </select>
                                        ) : (
                                            <StatusBadge status={job.status} type="job" />
                                        )}
                                    </td>
                                    <td className={`${styles.tableData} ${styles.tableDataActions}`}>
                                        {editingJobId === job.id ? (
                                            <>
                                                <button className={styles.actionButtonSave} onClick={() => { onUpdateJob(job.id, editJob); cancelJobEdit(); }}>Save</button>
                                                <button className={styles.actionButtonCancel} onClick={cancelJobEdit}>Cancel</button>
                                            </>
                                        ) : (
                                            <>
                                                <button className={styles.actionButtonEdit} title="Edit" onClick={() => startJobEdit(job)}><Edit className={styles.actionIcon} /></button>
                                                <button className={styles.actionButtonDelete} title="Delete" onClick={() => { if (window.confirm('Delete job?')) onDeleteJob(job.id); }}><Trash2 className={styles.actionIcon} /></button>
                                            </>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

// Section 4: Site Content Management
const SiteContentManagement = () => (
    <div className={styles.dashboardContainer}>
        <h2 className={styles.sectionTitle}>Site Content Management</h2>
        
        <div className={styles.contentGrid}>
            <div className={styles.contentCard}>
                <div className={styles.contentCardHeader}>
                    <Home className={styles.contentCardIcon} />
                    <div>
                        <h4 className={styles.contentCardTitle}>Homepage Hero & CTAs</h4>
                        <p className={styles.contentCardDescription}>Edit the main landing page text, slogan, and call-to-action buttons.</p>
                    </div>
                </div>
                <button className={styles.contentCardButton}>
                    Go to Editor <ArrowRight className={styles.contentCardButtonIcon} />
                </button>
            </div>
            
            <div className={styles.contentCard}>
                <div className={styles.contentCardHeader}>
                    <Zap className={styles.contentCardIcon} />
                    <div>
                        <h4 className={styles.contentCardTitle}>Features Section</h4>
                        <p className={styles.contentCardDescription}>Update the details, icons, and descriptions of all platform features.</p>
                    </div>
                </div>
                <button className={styles.contentCardButton}>
                    Go to Editor <ArrowRight className={styles.contentCardButtonIcon} />
                </button>
            </div>
            
            <div className={styles.contentCard}>
                <div className={styles.contentCardHeader}>
                    <Settings className={styles.contentCardIcon} />
                    <div>
                        <h4 className={styles.contentCardTitle}>FAQ & Support Articles</h4>
                        <p className={styles.contentCardDescription}>Manage the list of frequently asked questions and public support documentation.</p>
                    </div>
                </div>
                <button className={styles.contentCardButton}>
                    Go to Editor <ArrowRight className={styles.contentCardButtonIcon} />
                </button>
            </div>
            
            <div className={styles.contentCard}>
                <div className={styles.contentCardHeader}>
                    <BarChart className={styles.contentCardIcon} />
                    <div>
                        <h4 className={styles.contentCardTitle}>Global SEO Settings</h4>
                        <p className={styles.contentCardDescription}>Modify meta titles, descriptions, and keywords for search engine optimization.</p>
                    </div>
                </div>
                <button className={styles.contentCardButton}>
                    Go to Editor <ArrowRight className={styles.contentCardButtonIcon} />
                </button>
            </div>
        </div>
    </div>
);

// --- MAIN ADMIN PANEL COMPONENT ---
const AdminPanel = () => {
    const [activeTab, setActiveTab] = React.useState('analytics');
    const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

    // Data loading state
    const [data, setData] = React.useState(null);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState(null);

    const fetchData = React.useCallback(async () => {
        setLoading(true);
        try {
            const res = await getAdminDashboard();
            setData(res);
            setError(null);
        } catch (err) {
            console.error(err);
            setError('Failed to load admin data');
        } finally {
            setLoading(false);
        }
    }, []);

    React.useEffect(() => {
        fetchData();
    }, [fetchData]);

    // CRUD handlers
    const handleCreate = async (candidate) => {
        try {
            await createCandidate(candidate);
            await fetchData();
        } catch (err) {
            console.error(err);
            alert('Failed to create candidate');
        }
    };

    const handleUpdate = async (id, candidate) => {
        try {
            await updateCandidate(id, candidate);
            await fetchData();
        } catch (err) {
            console.error(err);
            alert('Failed to update candidate');
        }
    };

    const handleDelete = async (id) => {
        try {
            await deleteCandidate(id);
            await fetchData();
        } catch (err) {
            console.error(err);
            alert('Failed to delete candidate');
        }
    };

    // Employer CRUD handlers (new)
    const handleCreateEmployer = async (employer) => {
        try {
            await createEmployer(employer);
            await fetchData();
        } catch (err) {
            console.error(err);
            alert('Failed to create employer');
        }
    };

    const handleUpdateEmployer = async (id, employer) => {
        try {
            await updateEmployer(id, employer);
            await fetchData();
        } catch (err) {
            console.error(err);
            alert('Failed to update employer');
        }
    };

    const handleDeleteEmployer = async (id) => {
        try {
            await deleteEmployer(id);
            await fetchData();
        } catch (err) {
            console.error(err);
            alert('Failed to delete employer');
        }
    };

    // Job CRUD handlers (new)
    const handleCreateJob = async (job) => {
        try {
            await createJob(job);
            await fetchData();
        } catch (err) {
            console.error(err);
            alert('Failed to create job');
        }
    };

    const handleUpdateJob = async (id, job) => {
        try {
            await updateJob(id, job);
            await fetchData();
        } catch (err) {
            console.error(err);
            alert('Failed to update job');
        }
    };

    const handleDeleteJob = async (id) => {
        try {
            await deleteJob(id);
            await fetchData();
        } catch (err) {
            console.error(err);
            alert('Failed to delete job');
        }
    };

    const renderContent = () => {
        if (loading) return <div className={styles.loadingWrapper}>Loading...</div>;
        if (error) return <div className={styles.errorWrapper}>{error}</div>;

        switch (activeTab) {
            case 'analytics':
                return <AnalyticsDashboard data={data} />;
            case 'users':
                return <ManageUsers
                    data={data}
                    onCreate={handleCreate}
                    onUpdate={handleUpdate}
                    onDelete={handleDelete}
                    onCreateEmployer={handleCreateEmployer}
                    onUpdateEmployer={handleUpdateEmployer}
                    onDeleteEmployer={handleDeleteEmployer}
                />;
            case 'jobs':
                return <ManageJobs
                    data={data}
                    onCreateJob={handleCreateJob}
                    onUpdateJob={handleUpdateJob}
                    onDeleteJob={handleDeleteJob}
                />;
            case 'content':
                return <SiteContentManagement />;
            case 'about':
                return <AboutManagement />;
            case 'blogs':
                return <BlogsManagement />;
            case 'frontend':
                return <FrontendManagement />;
            default:
                return <AnalyticsDashboard data={data} />;
        }
    };

    return (
        <div className={styles.adminPanel}>
            
            {/* Mobile Sidebar Toggle Button */}
            <button 
                className={styles.mobileToggle}
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                title="Toggle Menu"
            >
                {isSidebarOpen ? <X className={styles.toggleIcon} /> : <Menu className={styles.toggleIcon} />}
            </button>

            {/* 1. Header + Navbar (Sidebar) */}
            <div className={`${styles.sidebar} ${isSidebarOpen ? styles.sidebarOpen : styles.sidebarClosed}`}>
                
                {/* Logo */}
                <Link to="/" className={styles.logo}>
                    <span className={styles.logoHighlight}>Job</span>Vibes
                </Link>               

                {/* Navigation Links */}
                <nav className={styles.nav}>
                    <SidebarLink 
                        title="Dashboard" 
                        icon={LayoutDashboard} 
                        isActive={activeTab === 'analytics'} 
                        onClick={() => { setActiveTab('analytics'); setIsSidebarOpen(false); }}
                    />
                    <SidebarLink 
                        title="Manage Users" 
                        icon={Users} 
                        isActive={activeTab === 'users'} 
                        onClick={() => { setActiveTab('users'); setIsSidebarOpen(false); }}
                    />
                    <SidebarLink 
                        title="Manage Jobs" 
                        icon={Briefcase} 
                        isActive={activeTab === 'jobs'} 
                        onClick={() => { setActiveTab('jobs'); setIsSidebarOpen(false); }}
                    />
                    <SidebarLink 
                        title="Site Content" 
                        icon={Edit} 
                        isActive={activeTab === 'content'} 
                        onClick={() => { setActiveTab('content'); setIsSidebarOpen(false); }}
                    />
                    
                    {/* New Options Added Here */}
                    <div className={styles.sidebarDivider}>Additional Pages</div>
                    
                    <SidebarLink 
                        title="About" 
                        icon={Info} 
                        isActive={activeTab === 'about'} 
                        onClick={() => { setActiveTab('about'); setIsSidebarOpen(false); }}
                    />
                    <SidebarLink 
                        title="Blogs" 
                        icon={FileText} 
                        isActive={activeTab === 'blogs'} 
                        onClick={() => { setActiveTab('blogs'); setIsSidebarOpen(false); }}
                    />
                    <SidebarLink 
                        title="Frontend" 
                        icon={Code} 
                        isActive={activeTab === 'frontend'} 
                        onClick={() => { setActiveTab('frontend'); setIsSidebarOpen(false); }}
                    />
                    
                    <div className={styles.sidebarDivider}>System</div>
                    
                    <SidebarLink 
                        title="Settings" 
                        icon={Settings} 
                        isActive={activeTab === 'settings'} 
                        onClick={() => { setActiveTab('settings'); setIsSidebarOpen(false); }}
                    />
                </nav>

                {/* Footer/Logout */}
                <div className={styles.logoutSection}>
                    <button className={styles.logoutButton}>
                        Logout
                    </button>
                </div>
            </div>

            {/* Main Content Area */}
            <div className={styles.mainContentArea}>
                {/* Render the active section content */}
                {renderContent()}
            </div>
            
             {/* Overlay for mobile view when sidebar is open */}
            {isSidebarOpen && <div className={styles.overlay} onClick={() => setIsSidebarOpen(false)}></div>}
        </div>
    );
};

export default AdminPanel;
