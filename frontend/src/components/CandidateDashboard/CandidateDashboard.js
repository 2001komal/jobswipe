import React, { useState, useEffect } from "react";
import Footer from "../Footer/Footer";
import ProfessionalProfilePage from "../ProfessionalProfilePage/ProfessionalProfilePage.jsx";
import ApplicationForm from "../ApplicationForm/ApplicationForm"; 
import ManageSavedJobs from "../ManageSavedJobs/ManageSavedJobs";
import UpdateResumeModal from "../UpdateResumeModal/UpdateResumeModal";
import {
    Box,
    Grid,
    Container,
    Typography,
    Card,
    CardContent,
    Button,
    AppBar,
    Toolbar,
    IconButton,
    Badge,
    CircularProgress,
    useMediaQuery,
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Snackbar,
    Alert,
    Chip,
    CardActions,
    CardHeader,
    Divider,
} from "@mui/material";
import { styled, useTheme } from "@mui/material/styles";
import {
    LayoutDashboard as LayoutDashboardIcon,
    User as UserIcon,
    Briefcase as BriefcaseIcon,
    Heart as HeartIcon,
    Lightbulb as LightbulbIcon,
    TrendingUp as TrendingUpIcon,
    Eye as EyeIcon,
    Zap as ZapIcon,
    Upload as UploadIcon,
    Menu as MenuIcon,
    X as CloseIcon,
    FileText as DescriptionIcon,
    Download as DownloadIcon,
    MapPin as LocationIcon,
    Calendar as CalendarIcon,
    IndianRupee as RupeeIcon,
} from "lucide-react";
import { getUserDashboard } from '../../services/userService';

// ============================================================================
// STYLED COMPONENTS
// ============================================================================

const StatusChip = styled(Box)(({ statuscolor }) => ({
    marginTop: "12px",
    padding: "4px 12px",
    fontSize: "0.8rem",
    fontWeight: 600,
    borderRadius: "50px",
    border: "1px solid",
    alignSelf: "flex-start",
    ...(statuscolor === 'yellow' && {
        backgroundColor: '#fef3c7', borderColor: '#fcd34d', color: '#b45309'
    }),
    ...(statuscolor === 'green' && {
        backgroundColor: '#d1fae5', borderColor: '#34d399', color: '#065f46'
    }),
    ...(statuscolor === 'gray' && {
        backgroundColor: '#f3f4f6', borderColor: '#9ca3af', color: '#4b5563'
    }),
    ...(statuscolor === 'red' && {
        backgroundColor: '#fee2e2', borderColor: '#f87171', color: '#b91c1c'
    }),
    ...(statuscolor === 'blue' && {
        backgroundColor: '#dbeafe', borderColor: '#60a5fa', color: '#1d4ed8'
    }),
}));

// ============================================================================
// MODAL COMPONENTS
// ============================================================================

// Interview Details Modal
const InterviewDetailsModal = ({ open, onClose, job }) => (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
        <DialogTitle sx={{ bgcolor: '#fffcef', borderBottom: '1px solid #e0e0e0' }}>
            <Box display="flex" justifyContent="space-between" alignItems="center">
                <Typography variant="h6" fontWeight={700} color="black">
                    Interview Details - {job?.title}
                </Typography>
                <IconButton onClick={onClose} size="small">
                    <CloseIcon />
                </IconButton>
            </Box>
        </DialogTitle>
        <DialogContent sx={{ bgcolor: '#fffcef', pt: 3 }}>
            <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                    <Card sx={{ p: 2, mb: 2, bgcolor: '#f8f9fa' }}>
                        <Typography variant="subtitle1" fontWeight={600} color="primary" gutterBottom>
                            📅 Interview Schedule
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            <strong>Date:</strong> {job?.interviewDate || "15 March 2024"}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            <strong>Time:</strong> {job?.interviewTime || "10:30 AM"}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            <strong>Mode:</strong> {job?.interviewMode || "Virtual (Google Meet)"}
                        </Typography>
                    </Card>
                </Grid>
                <Grid item xs={12} md={6}>
                    <Card sx={{ p: 2, mb: 2, bgcolor: '#f8f9fa' }}>
                        <Typography variant="subtitle1" fontWeight={600} color="primary" gutterBottom>
                            👤 Interviewer Details
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            <strong>Name:</strong> {job?.interviewerName || "Ms. Priya Sharma"}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            <strong>Role:</strong> {job?.interviewerRole || "HR Manager"}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            <strong>Email:</strong> {job?.interviewerEmail || "priya.sharma@company.com"}
                        </Typography>
                    </Card>
                </Grid>
                <Grid item xs={12}>
                    <Card sx={{ p: 2, bgcolor: '#f8f9fa' }}>
                        <Typography variant="subtitle1" fontWeight={600} color="primary" gutterBottom>
                            📝 Important Notes
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            • Please join 10 minutes before the scheduled time
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            • Keep your resume and portfolio ready
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            • Prepare for technical questions related to React and Node.js
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            • Dress code: Business Casual
                        </Typography>
                    </Card>
                </Grid>
            </Grid>
        </DialogContent>
        <DialogActions sx={{ bgcolor: '#fffcef', p: 2, borderTop: '1px solid #e0e0e0' }}>
            <Button variant="outlined" onClick={onClose}>
                Close
            </Button>
            <Button variant="contained" color="primary">
                Add to Calendar
            </Button>
        </DialogActions>
    </Dialog>
);

// Application Status Modal
const ApplicationStatusModal = ({ open, onClose, job }) => (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ bgcolor: '#fffcef', borderBottom: '1px solid #e0e0e0' }}>
            <Box display="flex" justifyContent="space-between" alignItems="center">
                <Typography variant="h6" fontWeight={700} color="black">
                    Application Status - {job?.title}
                </Typography>
                <IconButton onClick={onClose} size="small">
                    <CloseIcon />
                </IconButton>
            </Box>
        </DialogTitle>
        <DialogContent sx={{ bgcolor: '#fffcef', pt: 3 }}>
            <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle1" fontWeight={600} color="primary" gutterBottom>
                    📊 Current Status
                </Typography>
                <Card sx={{ p: 2, bgcolor: '#d1fae5', border: '1px solid #34d399' }}>
                    <Typography variant="body1" fontWeight={600} color="#065f46">
                        {job?.status || "Shortlisted for Technical Round"}
                    </Typography>
                </Card>
            </Box>

            <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle1" fontWeight={600} color="primary" gutterBottom>
                    📅 Timeline
                </Typography>
                <Box sx={{ pl: 2, borderLeft: '2px solid #3b82f6' }}>
                    {[
                        { date: "01 Mar 2024", status: "Application Submitted", completed: true },
                        { date: "05 Mar 2024", status: "Resume Screening", completed: true },
                        { date: "10 Mar 2024", status: "Technical Assessment", completed: true },
                        { date: "15 Mar 2024", status: "Technical Interview", completed: false },
                        { date: "20 Mar 2024", status: "HR Interview", completed: false },
                        { date: "25 Mar 2024", status: "Final Decision", completed: false },
                    ].map((step, index) => (
                        <Box key={index} sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
                            <Box sx={{
                                width: 20,
                                height: 20,
                                borderRadius: '50%',
                                bgcolor: step.completed ? '#10b981' : '#e5e7eb',
                                mr: 2,
                                border: '2px solid white',
                                boxShadow: 1
                            }} />
                            <Box>
                                <Typography variant="body2" fontWeight={600} color="black">
                                    {step.status}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                    {step.date}
                                </Typography>
                            </Box>
                        </Box>
                    ))}
                </Box>
            </Box>

            <Box>
                <Typography variant="subtitle1" fontWeight={600} color="primary" gutterBottom>
                    📞 Contact Information
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    For any queries, contact: careers@{job?.company?.toLowerCase() || 'company'}.com
                </Typography>
            </Box>
        </DialogContent>
        <DialogActions sx={{ bgcolor: '#fffcef', p: 2, borderTop: '1px solid #e0e0e0' }}>
            <Button variant="outlined" onClick={onClose}>
                Close
            </Button>
            <Button variant="contained" color="primary">
                Contact Recruiter
            </Button>
        </DialogActions>
    </Dialog>
);

// Job Details Modal
const JobDetailsModal = ({ open, onClose, job, onApplyNow }) => {
    const [showApplyForm, setShowApplyForm] = useState(false);

    const handleApplyClick = () => {
        onApplyNow(job);
        onClose();
    };

    return (
        <>
            <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
                <DialogTitle sx={{ bgcolor: '#fffcef', borderBottom: '1px solid #e0e0e0' }}>
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                        <Typography variant="h6" fontWeight={700} color="black">
                            {job?.title} - Details
                        </Typography>
                        <IconButton onClick={onClose} size="small">
                            <CloseIcon />
                        </IconButton>
                    </Box>
                </DialogTitle>
                <DialogContent sx={{ bgcolor: '#fffcef', pt: 3 }}>
                    <Grid container spacing={3}>
                        <Grid item xs={12} md={6}>
                            <Card sx={{ p: 2, mb: 2, bgcolor: '#f8f9fa' }}>
                                <Typography variant="subtitle1" fontWeight={600} color="primary" gutterBottom>
                                    🏢 Company Overview
                                </Typography>
                                <Typography variant="body2" color="text.secondary" paragraph>
                                    {job?.companyDescription || "A leading tech company specializing in innovative solutions."}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    <strong>📍 Location:</strong> {job?.location}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    <strong>💼 Experience:</strong> {job?.experience || "2-5 years"}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    <strong>💰 Salary:</strong> {job?.salary || "Competitive"}
                                </Typography>
                            </Card>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Card sx={{ p: 2, mb: 2, bgcolor: '#f8f9fa' }}>
                                <Typography variant="subtitle1" fontWeight={600} color="primary" gutterBottom>
                                    🎯 Job Requirements
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    • {job?.requirements?.[0] || "Strong proficiency in React.js"}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    • {job?.requirements?.[1] || "Experience with Node.js/Express"}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    • {job?.requirements?.[2] || "Knowledge of MongoDB/SQL"}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    • {job?.requirements?.[3] || "Good understanding of REST APIs"}
                                </Typography>
                            </Card>
                        </Grid>
                        <Grid item xs={12}>
                            <Card sx={{ p: 2, bgcolor: '#f8f9fa' }}>
                                <Typography variant="subtitle1" fontWeight={600} color="primary" gutterBottom>
                                    📋 Job Description
                                </Typography>
                                <Typography variant="body2" color="text.secondary" paragraph>
                                    {job?.fullDescription || 
                                        "We are looking for a skilled Frontend Developer to join our dynamic team. You will be responsible for developing user interface components and implementing them following well-known React.js workflows."}
                                </Typography>
                            </Card>
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions sx={{ bgcolor: '#fffcef', p: 2, borderTop: '1px solid #e0e0e0' }}>
                    <Button variant="outlined" onClick={onClose}>
                        Close
                    </Button>
                    <Button variant="contained" color="primary">
                        Save Job
                    </Button>
                    <Button variant="contained" color="success" onClick={handleApplyClick}>
                        Apply Now
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
};

// All Applications Modal
const AllApplicationsModal = ({ open, onClose, applications, onViewDetails, onExport }) => {
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

    const handleExport = () => {
        // Create CSV content
        const csvContent = [
            ['Job Title', 'Company', 'Location', 'Status', 'Applied Days Ago'],
            ...applications.map(app => [
                app.title,
                app.company,
                app.location,
                app.status,
                app.days
            ])
        ].map(row => row.join(',')).join('\n');

        // Create download link
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'job-applications.csv';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        setSnackbar({
            open: true,
            message: 'Applications exported successfully!',
            severity: 'success'
        });
        onExport?.();
    };

    return (
        <>
            <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
                <DialogTitle sx={{ bgcolor: '#fffcef', borderBottom: '1px solid #e0e0e0' }}>
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                        <Typography variant="h6" fontWeight={700} color="black">
                            All Applications ({applications?.length || 0})
                        </Typography>
                        <IconButton onClick={onClose} size="small">
                            <CloseIcon />
                        </IconButton>
                    </Box>
                </DialogTitle>
                <DialogContent sx={{ bgcolor: '#fffcef', pt: 3 }}>
                    <Grid container spacing={2}>
                        {applications?.map((app, index) => (
                            <Grid item xs={12} key={index}>
                                <Card sx={{ p: 2, mb: 1, bgcolor: '#f8f9fa', '&:hover': { bgcolor: '#e9ecef' } }}>
                                    <Box display="flex" justifyContent="space-between" alignItems="center">
                                        <Box>
                                            <Typography variant="subtitle1" fontWeight={600} color="black">
                                                {app.title}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary">
                                                {app.company} • {app.location}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                Applied {app.days} days ago
                                            </Typography>
                                        </Box>
                                        <Box display="flex" alignItems="center" gap={2}>
                                            <Box sx={{
                                                px: 2,
                                                py: 0.5,
                                                borderRadius: '20px',
                                                bgcolor: app.status?.includes('Interview') ? '#fef3c7' :
                                                        app.status?.includes('Shortlisted') ? '#d1fae5' : '#fee2e2',
                                                color: app.status?.includes('Interview') ? '#b45309' :
                                                    app.status?.includes('Shortlisted') ? '#065f46' : '#b91c1c',
                                                fontWeight: 600,
                                                fontSize: '0.8rem'
                                            }}>
                                                {app.status}
                                            </Box>
                                            <Button 
                                                size="small" 
                                                variant="outlined"
                                                onClick={() => {
                                                    onViewDetails(app);
                                                    onClose();
                                                }}
                                            >
                                                View Details
                                            </Button>
                                        </Box>
                                    </Box>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </DialogContent>
                <DialogActions sx={{ bgcolor: '#fffcef', p: 2, borderTop: '1px solid #e0e0e0' }}>
                    <Button variant="outlined" onClick={onClose}>
                        Close
                    </Button>
                    <Button 
                        variant="contained" 
                        color="primary" 
                        startIcon={<DownloadIcon size={18} />}
                        onClick={handleExport}
                    >
                        Export Applications
                    </Button>
                </DialogActions>
            </Dialog>

            <Snackbar
                open={snackbar.open}
                autoHideDuration={3000}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert severity={snackbar.severity}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </>
    );
};

// Manage Saved Jobs Modal Component
const ManageSavedJobsModal = ({ open, onClose, savedJobs, onApplyNow, onViewDetails }) => {
    return (
        <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
            <DialogTitle sx={{ bgcolor: '#fffcef', borderBottom: '1px solid #e0e0e0' }}>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Typography variant="h6" fontWeight={700} color="black">
                        Manage Saved Jobs ({savedJobs?.length || 0})
                    </Typography>
                    <IconButton onClick={onClose} size="small">
                        <CloseIcon />
                    </IconButton>
                </Box>
            </DialogTitle>
            <DialogContent sx={{ bgcolor: '#fffcef', pt: 3 }}>
                <Grid container spacing={3}>
                    {savedJobs?.map((job, index) => (
                        <Grid item xs={12} key={index}>
                            <Card sx={{ 
                                p: 2, 
                                mb: 2, 
                                bgcolor: '#f8f9fa',
                                border: '1px solid #e0e0e0',
                                borderRadius: '12px',
                                boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                                '&:hover': {
                                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                                    transform: 'translateY(-2px)',
                                    transition: 'all 0.3s ease'
                                }
                            }}>
                                <Box display="flex" justifyContent="space-between" alignItems="flex-start">
                                    <Box sx={{ flex: 1 }}>
                                        <Typography variant="h6" fontWeight={700} color="black" gutterBottom>
                                            {job.title}
                                        </Typography>
                                        
                                        <Box display="flex" alignItems="center" gap={2} mb={1}>
                                            <Box display="flex" alignItems="center" gap={0.5}>
                                                <BriefcaseIcon size={16} color="#666" />
                                                <Typography variant="body2" color="text.secondary">
                                                    {job.company}
                                                </Typography>
                                            </Box>
                                            <Box display="flex" alignItems="center" gap={0.5}>
                                                <LocationIcon size={16} color="#666" />
                                                <Typography variant="body2" color="text.secondary">
                                                    {job.location}
                                                </Typography>
                                            </Box>
                                            {job.salary && (
                                                <Box display="flex" alignItems="center" gap={0.5}>
                                                    <RupeeIcon size={16} color="#666" />
                                                    <Typography variant="body2" color="text.secondary" fontWeight={600}>
                                                        {job.salary}
                                                    </Typography>
                                                </Box>
                                            )}
                                        </Box>
                                        
                                        {job.saved && (
                                            <Box display="flex" alignItems="center" gap={0.5}>
                                                <CalendarIcon size={14} color="#666" />
                                                <Typography variant="caption" color="text.secondary">
                                                    Saved {job.saved}
                                                </Typography>
                                            </Box>
                                        )}
                                    </Box>
                                    
                                    <Box display="flex" flexDirection="column" gap={1} ml={2}>
                                        <Button
                                            variant="outlined"
                                            size="small"
                                            onClick={() => {
                                                onViewDetails(job);
                                                onClose();
                                            }}
                                            sx={{
                                                minWidth: '100px',
                                                textTransform: 'none',
                                                fontWeight: 600,
                                                borderColor: '#800020',
                                                color: '#800020',
                                                '&:hover': {
                                                    borderColor: '#600018',
                                                    backgroundColor: 'rgba(128, 0, 32, 0.04)'
                                                }
                                            }}
                                        >
                                            View Details
                                        </Button>
                                        <Button
                                            variant="contained"
                                            size="small"
                                            onClick={() => {
                                                onApplyNow(job);
                                                onClose();
                                            }}
                                            sx={{
                                                minWidth: '100px',
                                                textTransform: 'none',
                                                fontWeight: 600,
                                                backgroundColor: '#800020',
                                                '&:hover': {
                                                    backgroundColor: '#600018'
                                                }
                                            }}
                                        >
                                            Apply Now
                                        </Button>
                                    </Box>
                                </Box>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </DialogContent>
            <DialogActions sx={{ 
                bgcolor: '#fffcef', 
                p: 2, 
                borderTop: '1px solid #e0e0e0',
                display: 'flex',
                justifyContent: 'space-between'
            }}>
                <Button 
                    variant="text" 
                    onClick={onClose}
                    sx={{
                        fontWeight: 600,
                        color: '#666',
                        '&:hover': {
                            backgroundColor: 'transparent',
                            color: '#333'
                        }
                    }}
                >
                    Cancel
                </Button>
                <Button 
                    variant="outlined" 
                    onClick={onClose}
                    sx={{
                        borderColor: '#800020',
                        color: '#800020',
                        fontWeight: 600,
                        '&:hover': {
                            borderColor: '#600018',
                            backgroundColor: 'rgba(128, 0, 32, 0.04)'
                        }
                    }}
                >
                    Done
                </Button>
            </DialogActions>
        </Dialog>
    );
};

// ============================================================================
// JOB CARD COMPONENT
// ============================================================================

const JobCard = ({ job, type, onViewInterview, onViewStatus, onViewDetails, onApplyNow }) => {
    let statusColor = "";
    let statusText = "";
    let Icon = BriefcaseIcon;
    let primaryButtonText = "View Details";

    if (type === "applied") {
        Icon = LayoutDashboardIcon;
        statusText = job.status;
        if (job.status.includes("Interview")) {
            statusColor = "yellow";
            primaryButtonText = "View Interview Details";
        } else if (job.status.includes("Shortlisted")) {
            statusColor = "green";
            primaryButtonText = "View Status";
        } else {
            statusColor = "red";
        }
    } else if (type === "saved") {
        Icon = HeartIcon;
        statusText = job.salary || "Salary N/A";
        statusColor = "red";
        primaryButtonText = "Apply Now";
    } else if (type === "suggested") {
        Icon = LightbulbIcon;
        statusText = `AI Match: ${job.match}%`;
        statusColor = "blue";
        primaryButtonText = "Check Vibe";
    }

    const handleButtonClick = () => {
        if (type === "applied") {
            if (job.status.includes("Interview")) {
                onViewInterview(job);
            } else if (job.status.includes("Shortlisted")) {
                onViewStatus(job);
            } else {
                onViewDetails(job);
            }
        } else if (type === "saved") {
            onApplyNow(job);
        } else {
            onViewDetails(job);
        }
    };

    return (
        <Card elevation={3} sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            p: 2,
            bgcolor: "#fffcef",
            transition: 'transform 0.3s, box-shadow 0.3s',
            '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: 8
            }
        }}>
            <CardContent sx={{ p: 0, '&:last-child': { pb: 0 } }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                    <Box>
                        <Typography variant="h6" component="h3" sx={{ fontWeight: 700, lineHeight: 1.4, fontSize: '1.1rem', color: "black" }}>
                            {job.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            {job.company} &middot; {job.location}
                        </Typography>
                    </Box>
                    <Icon size={20} color="primary" />
                </Box>

                <StatusChip statuscolor={statusColor}>
                    {statusText}
                </StatusChip>

                {type === "applied" && job.days && (
                    <Typography variant="caption" color="text.disabled" display="block" mt={0.5}>
                        Applied {job.days} days ago
                    </Typography>
                )}
            </CardContent>

            <Button
                variant="text"
                size="small"
                onClick={handleButtonClick}
                sx={{
                    mt: 2,
                    alignSelf: 'flex-start',
                    fontWeight: 700,
                    textTransform: 'none',
                    '&:hover': { bgcolor: 'transparent' }
                }}
            >
                {primaryButtonText}
            </Button>
        </Card>
    );
};

const AnalyticCard = ({ title, value, icon: Icon, color, bg = "#fffcef" }) => (
    <Card
        sx={{
            p: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 2,
            borderLeft: `5px solid ${color}`,
            boxShadow: 2,
            bgcolor: bg,
        }}
    >
        <Box>
            <Typography variant="body2" color="text.secondary" fontWeight={500}>
                {title}
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 800, color, mt: 0.5 }}>
                {value}
            </Typography>
        </Box>
        <Box sx={{ p: 1, borderRadius: "50%", bgcolor: `${color}1A` }}>
            <Icon size={28} color={color} />
        </Box>
    </Card>
);

const ProfileProgress = ({ percent }) => (
    <Box sx={{ position: 'relative', display: 'inline-flex' }}>
        <CircularProgress
            variant="determinate"
            value={100}
            size={80}
            thickness={5}
            sx={{ color: '#e9ecef' }}
        />
        <CircularProgress
            variant="determinate"
            value={percent}
            size={80}
            thickness={5}
            sx={{
                color: 'primary.main',
                position: 'absolute',
                left: 0,
                [`& .${CircularProgress.circle}`]: {
                    strokeLinecap: 'round',
                },
            }}
        />
        <Box
            sx={{
                top: 0,
                left: 0,
                bottom: 0,
                right: 0,
                position: 'absolute',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
            }}
        >
            <Typography variant="h6" component="div" color="black" fontWeight={700}>
                {`${percent}%`}
            </Typography>
        </Box>
    </Box>
);

// ============================================================================
// MAIN COMPONENT
// ============================================================================

const CandidateDashboard = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [showProfileView, setShowProfileView] = useState(false);
    const [showAllApplications, setShowAllApplications] = useState(false);
    const [showApplicationForm, setShowApplicationForm] = useState(false);
    const [showManageSavedJobs, setShowManageSavedJobs] = useState(false);
    const [showUpdateResume, setShowUpdateResume] = useState(false);
    const [selectedJob, setSelectedJob] = useState(null);
    
    // Modal states
    const [showInterviewModal, setShowInterviewModal] = useState(false);
    const [showStatusModal, setShowStatusModal] = useState(false);
    const [showDetailsModal, setShowDetailsModal] = useState(false);
    
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const data = await getUserDashboard();
                setUser(data);
            } catch (err) {
                setError('Failed to load user data');
            } finally {
                setLoading(false);
            }
        };
        fetchUser();
    }, []);

    // Event Handlers
    const handleViewInterview = (job) => {
        setSelectedJob(job);
        setShowInterviewModal(true);
    };

    const handleViewStatus = (job) => {
        setSelectedJob(job);
        setShowStatusModal(true);
    };

    const handleViewDetails = (job) => {
        setSelectedJob(job);
        setShowDetailsModal(true);
    };

    const handleApplyNow = (job) => {
        setSelectedJob(job);
        setShowApplicationForm(true);
    };

    const handleManageSavedJobs = () => {
        setShowManageSavedJobs(true);
    };

    const handleUpdateResume = () => {
        setShowUpdateResume(true);
    };

    // Data processing
    const profile = user?.profile || {};
    
    // Default applications data (including Product Manager and Data Analyst from your example)
    const defaultApplications = [
        {
            id: 1,
            title: "AI/ML Engineer",
            company: "TechNova Solutions",
            status: "Interview Scheduled",
            location: "Bangalore",
            days: 2,
            interviewDate: "15 March 2024",
            interviewTime: "10:30 AM",
            interviewMode: "Virtual (Google Meet)",
            interviewerName: "Ms. Priya Sharma",
            interviewerRole: "HR Manager"
        },
        {
            id: 2,
            title: "Frontend Developer",
            company: "Vibe Media",
            status: "Shortlisted",
            location: "Remote",
            days: 5
        },
        {
            id: 3,
            title: "Product Manager",
            company: "Zeta Corp",
            status: "Application Viewed",
            location: "Mumbai",
            days: 10
        },
        {
            id: 4,
            title: "Data Analyst",
            company: "Innovate Inc.",
            status: "Application Sent",
            location: "Pune",
            days: 15
        }
    ];
    
    const appliedJobs = user?.appliedJobs || defaultApplications;
    
    // Default saved jobs data
    const defaultSavedJobs = [
        {
            id: 1,
            title: "Senior UI Designer",
            company: "Creative Flow",
            location: "Delhi NCR",
            salary: "₹18L - ₹25L",
            saved: "Recently",
            experience: "4-7 years",
            companyDescription: "A creative agency specializing in UI/UX design for tech companies."
        },
        {
            id: 2,
            title: "DevOps Specialist",
            company: "CloudNet",
            location: "Hyderabad",
            salary: "₹15L - ₹22L",
            saved: "Recently",
            experience: "3-6 years",
            companyDescription: "Cloud infrastructure and DevOps solutions provider."
        },
        {
            id: 3,
            title: "Product Manager",
            company: "Leading Tech Company",
            location: "Mumbai",
            salary: "Competitive",
            saved: "2 days ago",
            experience: "2-5 years",
            companyDescription: "A leading tech company specializing in innovative solutions.",
            requirements: [
                "Strong product management skills",
                "Experience with Agile methodologies",
                "Knowledge of market research",
                "Good understanding of user experience"
            ]
        }
    ];
    
    const savedJobs = user?.savedJobs || defaultSavedJobs;
    const suggestedJobs = user?.suggestedJobs || [];
    const badges = user?.badges || [];
    const analytics = user?.analytics || { profileViews: 0, jobsViewed: 0, engagementPoints: 0 };
    const profileComplete = user?.profileComplete ?? user?.profile?.completion ?? 0;

    const navItems = [
        { text: 'Dashboard', icon: LayoutDashboardIcon, active: true, href: '/dashboard' },
        { text: 'Jobs', icon: BriefcaseIcon, active: false, href: '#' },
        { text: 'Profile', icon: UserIcon, active: false, href: '#' },
        { text: 'Rewards', icon: ZapIcon, active: false, href: '#' },
    ];

    const toggleDrawer = (open) => (event) => {
        if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
            return;
        }
        setIsMenuOpen(open);
    };

    const handleExportApplications = () => {
        // Export logic is handled in the AllApplicationsModal component
        console.log('Exporting applications...');
    };

    if (loading) {
        return (
            <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <CircularProgress />
            </Box>
        );
    }

    if (error) {
        return (
            <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Typography color="error">{error}</Typography>
            </Box>
        );
    }

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: '#fffcef' }}>
            {/* Header */}
            <AppBar position="static" elevation={4} sx={{ bgcolor: '#800020' }}>
                <Toolbar sx={{ height: 72, justifyContent: 'space-between', px: { xs: 2, sm: 3, md: 4 } }}>
                    <a href="/dashboard" style={{ textDecoration: 'none' }}>
                        <Typography variant="h5" component="div" sx={{ fontWeight: 800, letterSpacing: '-0.5px', cursor: "pointer" }}>
                            <Box component="span" sx={{ color: '#0d0d0dff' }}>Job</Box>
                            <Box component="span" sx={{ color: 'white' }}>Vibes</Box>
                        </Typography>
                    </a>

                    <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 3 }}>
                        {navItems.map((item) => (
                            <Box component="a" key={item.text} href={item.href} sx={{
                                fontWeight: 600, display: 'flex', alignItems: 'center', gap: 0.5, p: '4px 0',
                                textDecoration: 'none', color: item.active ? '#00a86b' : '#ffffff',
                                borderBottom: item.active ? '3px solid #00a86b' : '3px solid transparent',
                                transition: 'color 0.3s, border-bottom 0.3s',
                                '&:hover': { color: '#4dce74ff', borderBottom: '3px solid #621fdeff' },
                            }}>
                                <item.icon size={16} />
                                {item.text}
                            </Box>
                        ))}
                    </Box>

                    <IconButton size="large" edge="end" onClick={toggleDrawer(true)} sx={{ display: { xs: 'block', md: 'none' }, color: 'white' }}>
                        <MenuIcon />
                    </IconButton>
                </Toolbar>
            </AppBar>

            {/* Mobile Drawer */}
            <Drawer anchor="right" open={isMenuOpen} onClose={toggleDrawer(false)}>
                <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)} onKeyDown={toggleDrawer(false)}>
                    <List>
                        {navItems.map((item) => (
                            <ListItem key={item.text} disablePadding>
                                <ListItemButton selected={item.active}>
                                    <ListItemIcon><item.icon color={item.active ? 'primary' : 'inherit'} /></ListItemIcon>
                                    <ListItemText primary={item.text} />
                                </ListItemButton>
                            </ListItem>
                        ))}
                    </List>
                </Box>
            </Drawer>

            {/* Main Content */}
            <Container maxWidth="xl" sx={{ py: { xs: 3, md: 5 } }}>
                <Typography variant="h3" component="h1" sx={{ fontWeight: 800, color: 'black', mb: 4, fontFamily: 'cursive', fontSize: { xs: '1.75rem', sm: '2.2rem' } }}>
                    Welcome back, {profile?.name || 'User'}!!
                </Typography>

                <Grid container spacing={4}>
                    {/* Left Column */}
                    <Grid item xs={12} lg={4}>
                        {/* Profile Overview Card */}
                        <Card elevation={4} sx={{ mb: 3, p: 3, bgcolor: "#fffcef" }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                                <Typography variant="h5" component="h2" sx={{ fontWeight: 700, color: 'black' }}>
                                    Profile Overview
                                </Typography>
                                <Button variant="contained" sx={{ backgroundColor: '#d1fae5', color: 'black', textTransform: 'none', fontWeight: 600 }} onClick={() => setShowProfileView(true)}>
                                    View Profile
                                </Button>
                            </Box>

                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 3 }}>
                                <ProfileProgress percent={profileComplete} />
                                <Box>
                                    <Typography variant="subtitle1" fontWeight={600} color="black">
                                        Profile Completion
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary" mt={0.5}>
                                        {profileComplete < 100 ? "Fill out more sections to unlock premium jobs." : "Great job! Your profile is complete. 🚀"}
                                    </Typography>
                                </Box>
                            </Box>

                            <Box sx={{ pt: 3, borderTop: '1px solid', borderColor: 'grey.200' }}>
                                <Typography variant="h6" fontWeight={600} mb={1} color="black">
                                    Resume Status
                                </Typography>
                                <Button variant="contained" fullWidth startIcon={<UploadIcon size={18} />} onClick={handleUpdateResume} sx={{ py: 1.5, textTransform: 'none', fontWeight: 600, bgcolor: '#d1fae5', color: 'primary.dark', '&:hover': { bgcolor: 'lightblue', color: 'black' } }}>
                                    Upload/Update Resume
                                </Button>
                                <Typography variant="caption" color="text.secondary" display="block" mt={1} textAlign="center">
                                    Last updated: {user?.resumeUpdated || 'N/A'}. Score: {user?.resumeScore ?? '--'}
                                </Typography>
                            </Box>
                        </Card>

                        {/* Badges Card */}
                        {badges.length > 0 && (
                            <Card elevation={4} sx={{ mb: 3, p: 3, bgcolor: '#fffcef' }}>
                                <Typography variant="h5" component="h2" sx={{ fontWeight: 700, mb: 2, color: "black" }}>
                                    Your Badges
                                </Typography>
                                <Grid container spacing={2}>
                                    {badges.map((badge, i) => {
                                        const Icon = badge.icon || BriefcaseIcon;
                                        return (
                                            <Grid item xs={4} sm={4} key={i}>
                                                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', p: 1.5, bgcolor: 'grey.50', borderRadius: 2, border: '1px solid', borderColor: 'grey.200', textAlign: 'center', color: 'black' }}>
                                                    <Icon size={28} sx={{ color: badge.color || 'text.primary' }} />
                                                    <Typography variant="caption" fontWeight={500} mt={0.5}>{badge.name}</Typography>
                                                </Box>
                                            </Grid>
                                        );
                                    })}
                                </Grid>
                            </Card>
                        )}

                        {/* Analytics Section */}
                        <Box>
                            <Typography variant="h5" fontWeight={700} mb={2} color="black">Analytics</Typography>
                            <AnalyticCard title="Profile Views" value={analytics.profileViews} icon={EyeIcon} color={theme.palette.error.main} bg="#fffcef" />
                            <AnalyticCard title="Jobs Viewed" value={analytics.jobsViewed} icon={TrendingUpIcon} color={theme.palette.success.main} bg="#fffcef" />
                            <AnalyticCard title="Engagement Points" value={analytics.engagementPoints} icon={ZapIcon} color={theme.palette.warning.dark} bg="#fffcef" />
                        </Box>
                    </Grid>

                    {/* Right Column */}
                    <Grid item xs={12} lg={8}>
                        {/* Applied Jobs */}
                        <Card elevation={4} sx={{ mb: 4, p: 3, bgcolor: "#fffcef" }}>
                            <Typography variant="h5" component="h2" sx={{ fontWeight: 700, mb: 2, display: 'flex', alignItems: 'center', gap: 1, color: 'black' }}>
                                Applied Jobs <Badge badgeContent={appliedJobs.length} color="primary" sx={{ '& .MuiBadge-badge': { height: 20, minWidth: 20, borderRadius: '50%' } }} />
                            </Typography>
                            <Grid container spacing={3}>
                                {appliedJobs.map((job) => (
                                    <Grid item xs={12} sm={6} md={4} key={job.id}>
                                        <JobCard 
                                            job={job} 
                                            type="applied" 
                                            onViewInterview={handleViewInterview} 
                                            onViewStatus={handleViewStatus} 
                                            onViewDetails={handleViewDetails} 
                                        />
                                    </Grid>
                                ))}
                            </Grid>
                            <Button variant="outlined" fullWidth sx={{ mt: 3, py: 1.5, textTransform: 'none', fontWeight: 600 }} onClick={() => setShowAllApplications(true)}>
                                View All Applications
                            </Button>
                        </Card>

                        {/* AI Recommendations */}
                        {suggestedJobs.length > 0 && (
                            <Card elevation={4} sx={{ mb: 4, p: 3, bgcolor: "#fffcef" }}>
                                <Typography variant="h5" component="h2" sx={{ fontWeight: 700, mb: 2, display: 'flex', alignItems: 'center', gap: 1, color: "black" }}>
                                    Top AI Recommendations <LightbulbIcon size={24} color="black" />
                                </Typography>
                                <Grid container spacing={3}>
                                    {suggestedJobs.map((job) => (
                                        <Grid item xs={12} sm={6} md={4} key={job.id}>
                                            <JobCard job={job} type="suggested" onViewDetails={handleViewDetails} />
                                        </Grid>
                                    ))}
                                </Grid>
                                <Button variant="contained" fullWidth sx={{ mt: 3, py: 1.5, textTransform: 'none', fontWeight: 600, color: "blue", bgcolor: '#fffcef', border: '1px solid blue', '&:hover': { bgcolor: '#ded2f4ff' } }}>
                                    Browse More Matches
                                </Button>
                            </Card>
                        )}

                        {/* Saved for Later */}
                        <Card elevation={4} sx={{ mb: 4, p: 3, bgcolor: "#fffcef" }}>
                            <Typography variant="h5" component="h2" sx={{ fontWeight: 700, mb: 2, display: 'flex', alignItems: 'center', gap: 1, color: "black" }}>
                                Saved for Later <HeartIcon size={24} color="black" />
                            </Typography>
                            <Grid container spacing={3}>
                                {savedJobs.map((job) => (
                                    <Grid item xs={12} sm={6} md={4} key={job.id}>
                                        <JobCard job={job} type="saved" onApplyNow={handleApplyNow} />
                                    </Grid>
                                ))}
                            </Grid>
                            <Button 
                                variant="outlined" 
                                fullWidth 
                                sx={{ mt: 3, py: 1.5, textTransform: 'none', fontWeight: 600, color: "black" }}
                                onClick={handleManageSavedJobs}
                            >
                                Manage Saved Jobs
                            </Button>
                        </Card>
                    </Grid>
                </Grid>
            </Container>

            <Footer />

            {/* MODALS */}
            {showProfileView && <ProfessionalProfilePage user={user} onClose={() => setShowProfileView(false)} />}
            
            <InterviewDetailsModal open={showInterviewModal} onClose={() => setShowInterviewModal(false)} job={selectedJob} />
            <ApplicationStatusModal open={showStatusModal} onClose={() => setShowStatusModal(false)} job={selectedJob} />
            
            <JobDetailsModal 
                open={showDetailsModal} 
                onClose={() => setShowDetailsModal(false)} 
                job={selectedJob}
                onApplyNow={handleApplyNow}
            />
            
            <AllApplicationsModal 
                open={showAllApplications} 
                onClose={() => setShowAllApplications(false)} 
                applications={appliedJobs}
                onViewDetails={handleViewDetails}
                onExport={handleExportApplications}
            />
            
            {/* Application Form Modal */}
            <ApplicationForm 
                open={showApplicationForm}
                onClose={() => setShowApplicationForm(false)}
                job={selectedJob}
            />

            {/* Manage Saved Jobs Modal */}
            <ManageSavedJobsModal 
                open={showManageSavedJobs}
                onClose={() => setShowManageSavedJobs(false)}
                savedJobs={savedJobs}
                onApplyNow={handleApplyNow}
                onViewDetails={handleViewDetails}
            />

            {/* Update Resume Modal */}
            <UpdateResumeModal 
                open={showUpdateResume}
                onClose={() => setShowUpdateResume(false)}
                currentResume={user?.resume}
            />
        </Box>
    );
};

export default CandidateDashboard;