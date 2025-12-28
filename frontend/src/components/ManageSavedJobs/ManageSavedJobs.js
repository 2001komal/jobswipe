import React, { useState } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    IconButton,
    Typography,
    Box,
    Card,
    CardContent,
    Grid,
    Chip,
    TextField,
    InputAdornment
} from "@mui/material";
import {
    Search as SearchIcon,
    X as CloseIcon,
    Bookmark as BookmarkIcon,
    Trash2 as TrashIcon,
    Clock as ClockIcon,
    MapPin as MapPinIcon,
    Briefcase as BriefcaseIcon
} from "lucide-react";

const ManageSavedJobs = ({ open, onClose, savedJobs }) => {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedJobs, setSelectedJobs] = useState([]);

    const filteredJobs = savedJobs.filter(job =>
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleSelectJob = (jobId) => {
        setSelectedJobs(prev =>
            prev.includes(jobId)
                ? prev.filter(id => id !== jobId)
                : [...prev, jobId]
        );
    };

    const handleDeleteSelected = () => {
        // Handle delete logic here
        console.log("Deleting jobs:", selectedJobs);
        setSelectedJobs([]);
    };

    const handleApplyAll = () => {
        // Handle apply to all selected jobs
        console.log("Applying to jobs:", selectedJobs);
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
            <DialogTitle sx={{ 
                bgcolor: '#800020', 
                color: 'white',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <Typography variant="h6" fontWeight={700}>
                    Manage Saved Jobs ({savedJobs.length})
                </Typography>
                <IconButton onClick={onClose} sx={{ color: 'white' }}>
                    <CloseIcon />
                </IconButton>
            </DialogTitle>

            <DialogContent sx={{ p: 3, bgcolor: '#fffcef' }}>
                {/* Search and Actions Bar */}
                <Box sx={{ mb: 3, display: 'flex', gap: 2, alignItems: 'center' }}>
                    <TextField
                        fullWidth
                        placeholder="Search saved jobs..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon size={20} />
                                </InputAdornment>
                            ),
                            sx: { bgcolor: 'white' }
                        }}
                    />
                    
                    {selectedJobs.length > 0 && (
                        <Box sx={{ display: 'flex', gap: 1 }}>
                            <Button
                                variant="outlined"
                                color="error"
                                startIcon={<TrashIcon size={18} />}
                                onClick={handleDeleteSelected}
                            >
                                Delete ({selectedJobs.length})
                            </Button>
                            <Button
                                variant="contained"
                                startIcon={<BriefcaseIcon size={18} />}
                                onClick={handleApplyAll}
                            >
                                Apply All ({selectedJobs.length})
                            </Button>
                        </Box>
                    )}
                </Box>

                {/* Jobs Grid */}
                <Grid container spacing={2}>
                    {filteredJobs.map((job) => (
                        <Grid item xs={12} key={job.id}>
                            <Card sx={{ 
                                bgcolor: selectedJobs.includes(job.id) ? '#e0f2fe' : 'white',
                                border: selectedJobs.includes(job.id) ? '2px solid #1976d2' : '1px solid #e0e0e0',
                                '&:hover': { boxShadow: 3 }
                            }}>
                                <CardContent>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                        <Box sx={{ flex: 1 }}>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                                <input
                                                    type="checkbox"
                                                    checked={selectedJobs.includes(job.id)}
                                                    onChange={() => handleSelectJob(job.id)}
                                                    style={{ cursor: 'pointer' }}
                                                />
                                                <Typography variant="h6" fontWeight={600} color="black">
                                                    {job.title}
                                                </Typography>
                                            </Box>
                                            
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
                                                <Typography variant="body2" color="text.secondary">
                                                    <BriefcaseIcon size={16} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                                                    {job.company}
                                                </Typography>
                                                <Typography variant="body2" color="text.secondary">
                                                    <MapPinIcon size={16} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                                                    {job.location}
                                                </Typography>
                                                <Typography variant="body2" color="text.secondary">
                                                    <ClockIcon size={16} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                                                    Saved {job.savedDays || "recently"}
                                                </Typography>
                                            </Box>
                                            
                                            {job.salary && (
                                                <Chip 
                                                    label={job.salary} 
                                                    size="small" 
                                                    sx={{ bgcolor: '#d1fae5', color: '#065f46', fontWeight: 600 }}
                                                />
                                            )}
                                        </Box>
                                        
                                        <Box sx={{ display: 'flex', gap: 1 }}>
                                            <Button
                                                variant="outlined"
                                                size="small"
                                                startIcon={<BookmarkIcon size={16} />}
                                                sx={{ textTransform: 'none' }}
                                            >
                                                View Details
                                            </Button>
                                            <Button
                                                variant="contained"
                                                size="small"
                                                sx={{ 
                                                    bgcolor: '#800020',
                                                    '&:hover': { bgcolor: '#600018' },
                                                    textTransform: 'none'
                                                }}
                                            >
                                                Apply Now
                                            </Button>
                                        </Box>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>

                {filteredJobs.length === 0 && (
                    <Box sx={{ textAlign: 'center', py: 4 }}>
                        <BookmarkIcon size={64} color="#ccc" />
                        <Typography variant="h6" color="text.secondary" sx={{ mt: 2 }}>
                            No saved jobs found
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            {searchQuery ? "Try a different search term" : "Start saving jobs to see them here"}
                        </Typography>
                    </Box>
                )}
            </DialogContent>

            <DialogActions sx={{ p: 2, bgcolor: '#f8f9fa', borderTop: '1px solid #e0e0e0' }}>
                <Button onClick={onClose}>
                    Close
                </Button>
                <Button 
                    variant="contained"
                    disabled={selectedJobs.length === 0}
                    onClick={handleApplyAll}
                >
                    Apply to Selected ({selectedJobs.length})
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default ManageSavedJobs;