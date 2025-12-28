// ApplicationForm.jsx
import React, { useState } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    Box,
    Typography,
    IconButton,
    Grid,
    Divider,
    FormControlLabel,
    Checkbox,
    Alert,
    LinearProgress,
    Card,
    CardContent
} from "@mui/material";
import {
    Upload as UploadIcon,
    X as CloseIcon,
    FileText as FileTextIcon,
    CheckCircle as CheckCircleIcon,
    AlertCircle as AlertCircleIcon
} from "lucide-react";

const ApplicationForm = ({ open, onClose, job }) => {
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        coverLetter: "",
        resumeFile: null,
        termsAccepted: false
    });

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);

    // Handle file upload simulation
    const handleFileUpload = (event) => {
        const file = event.target.files[0];
        if (file) {
            // Check file size (5MB limit)
            if (file.size > 5 * 1024 * 1024) {
                setErrors({ ...errors, resumeFile: "File size must be less than 5MB" });
                return;
            }

            // Check file type
            const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
            if (!allowedTypes.includes(file.type)) {
                setErrors({ ...errors, resumeFile: "Only PDF, DOC, and DOCX files are allowed" });
                return;
            }

            setFormData({ ...formData, resumeFile: file });
            setErrors({ ...errors, resumeFile: null });

            // Simulate upload progress
            simulateUploadProgress();
        }
    };

    const simulateUploadProgress = () => {
        setUploadProgress(0);
        const interval = setInterval(() => {
            setUploadProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return prev + 10;
            });
        }, 100);
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = "Email is invalid";
        }
        if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
        if (!formData.coverLetter.trim()) newErrors.coverLetter = "Cover letter is required";
        if (!formData.resumeFile) newErrors.resumeFile = "Resume is required";
        if (!formData.termsAccepted) newErrors.termsAccepted = "You must accept the terms";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Success
            setIsSuccess(true);
            
            // Reset form after 2 seconds and close
            setTimeout(() => {
                resetForm();
                onClose();
                setIsSuccess(false);
            }, 2000);

        } catch (error) {
            console.error("Application submission error:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const resetForm = () => {
        setFormData({
            fullName: "",
            email: "",
            phone: "",
            coverLetter: "",
            resumeFile: null,
            termsAccepted: false
        });
        setErrors({});
        setUploadProgress(0);
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value
        });
        
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors({ ...errors, [name]: null });
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const file = e.dataTransfer.files[0];
            const event = { target: { files: [file] } };
            handleFileUpload(event);
        }
    };

    return (
        <Dialog 
            open={open} 
            onClose={isSubmitting ? null : onClose} 
            maxWidth="md" 
            fullWidth
            PaperProps={{
                sx: { 
                    borderRadius: 2,
                    bgcolor: '#fffcef'
                }
            }}
        >
            <DialogTitle sx={{ 
                bgcolor: '#800020', 
                color: 'white',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                py: 2
            }}>
                <Typography variant="h6" fontWeight={700}>
                    Apply for Position
                </Typography>
                <IconButton 
                    onClick={onClose} 
                    disabled={isSubmitting}
                    sx={{ color: 'white' }}
                >
                    <CloseIcon />
                </IconButton>
            </DialogTitle>

            <DialogContent sx={{ p: 0 }}>
                {isSuccess ? (
                    <Box sx={{ p: 4, textAlign: 'center' }}>
                        <CheckCircleIcon size={64} color="#10b981" />
                        <Typography variant="h5" sx={{ mt: 2, mb: 1, color: 'black', fontWeight: 700 }}>
                            Application Submitted!
                        </Typography>
                        <Typography variant="body1" color="text.secondary">
                            Your application has been successfully submitted for:
                        </Typography>
                        <Card sx={{ mt: 2, bgcolor: '#d1fae5' }}>
                            <CardContent>
                                <Typography variant="subtitle1" fontWeight={600}>
                                    {job?.title || "Position"}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {job?.company || "Company"}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Box>
                ) : (
                    <Box component="form" onSubmit={handleSubmit} sx={{ p: 3 }}>
                        {/* Job Info Card */}
                        <Card sx={{ mb: 3, bgcolor: '#f8f9fa', border: '1px solid #e0e0e0' }}>
                            <CardContent>
                                <Typography variant="h6" fontWeight={600} color="black" gutterBottom>
                                    {job?.title || "Job Title"}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {job?.company || "Company Name"} • {job?.location || "Location"}
                                </Typography>
                                {job?.salary && (
                                    <Typography variant="body2" color="primary" sx={{ mt: 1, fontWeight: 600 }}>
                                        Salary: {job.salary}
                                    </Typography>
                                )}
                            </CardContent>
                        </Card>

                        <Grid container spacing={3}>
                            {/* Personal Information */}
                            <Grid item xs={12}>
                                <Typography variant="subtitle1" fontWeight={600} color="black" gutterBottom>
                                    Personal Information
                                </Typography>
                                <Divider sx={{ mb: 2 }} />
                            </Grid>

                            <Grid item xs={12} md={6}>
                                <TextField
                                    fullWidth
                                    label="Full Name *"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    error={!!errors.fullName}
                                    helperText={errors.fullName}
                                    disabled={isSubmitting}
                                    InputProps={{
                                        sx: { bgcolor: 'white' }
                                    }}
                                />
                            </Grid>

                            <Grid item xs={12} md={6}>
                                <TextField
                                    fullWidth
                                    label="Email Address *"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    error={!!errors.email}
                                    helperText={errors.email}
                                    disabled={isSubmitting}
                                    InputProps={{
                                        sx: { bgcolor: 'white' }
                                    }}
                                />
                            </Grid>

                            <Grid item xs={12} md={6}>
                                <TextField
                                    fullWidth
                                    label="Phone Number *"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    error={!!errors.phone}
                                    helperText={errors.phone}
                                    disabled={isSubmitting}
                                    InputProps={{
                                        sx: { bgcolor: 'white' }
                                    }}
                                />
                            </Grid>

                            {/* Resume Upload */}
                            <Grid item xs={12}>
                                <Typography variant="subtitle1" fontWeight={600} color="black" gutterBottom sx={{ mt: 1 }}>
                                    Resume/CV Upload *
                                </Typography>
                                
                                <Box
                                    onDragOver={handleDragOver}
                                    onDrop={handleDrop}
                                    onClick={() => document.getElementById('resume-upload').click()}
                                    sx={{
                                        border: '2px dashed',
                                        borderColor: errors.resumeFile ? 'error.main' : '#ccc',
                                        borderRadius: 2,
                                        p: 4,
                                        textAlign: 'center',
                                        cursor: 'pointer',
                                        bgcolor: '#f8f9fa',
                                        '&:hover': {
                                            bgcolor: '#e9ecef',
                                            borderColor: 'primary.main'
                                        }
                                    }}
                                >
                                    <input
                                        id="resume-upload"
                                        type="file"
                                        accept=".pdf,.doc,.docx"
                                        onChange={handleFileUpload}
                                        style={{ display: 'none' }}
                                        disabled={isSubmitting}
                                    />
                                    
                                    <UploadIcon size={48} color="#666" />
                                    
                                    <Typography variant="h6" sx={{ mt: 2, mb: 1, color: 'black' }}>
                                        {formData.resumeFile ? formData.resumeFile.name : "Upload Your Resume"}
                                    </Typography>
                                    
                                    <Typography variant="body2" color="text.secondary">
                                        Drag & drop or click to browse
                                    </Typography>
                                    
                                    <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 1 }}>
                                        Supported formats: PDF, DOC, DOCX (Max 5MB)
                                    </Typography>

                                    {uploadProgress > 0 && uploadProgress < 100 && (
                                        <Box sx={{ mt: 2 }}>
                                            <LinearProgress 
                                                variant="determinate" 
                                                value={uploadProgress} 
                                                sx={{ height: 8, borderRadius: 4 }}
                                            />
                                            <Typography variant="caption" color="text.secondary">
                                                Uploading... {uploadProgress}%
                                            </Typography>
                                        </Box>
                                    )}

                                    {formData.resumeFile && uploadProgress === 100 && (
                                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 2, color: 'success.main' }}>
                                            <CheckCircleIcon size={20} />
                                            <Typography variant="body2" sx={{ ml: 1 }}>
                                                File uploaded successfully
                                            </Typography>
                                        </Box>
                                    )}
                                </Box>
                                
                                {errors.resumeFile && (
                                    <Typography variant="caption" color="error" sx={{ mt: 1, display: 'block' }}>
                                        <AlertCircleIcon size={16} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                                        {errors.resumeFile}
                                    </Typography>
                                )}
                            </Grid>

                            {/* Cover Letter */}
                            <Grid item xs={12}>
                                <Typography variant="subtitle1" fontWeight={600} color="black" gutterBottom>
                                    Cover Letter *
                                </Typography>
                                <TextField
                                    fullWidth
                                    name="coverLetter"
                                    value={formData.coverLetter}
                                    onChange={handleChange}
                                    multiline
                                    rows={5}
                                    placeholder="Why are you interested in this position? Highlight your relevant experience and skills..."
                                    error={!!errors.coverLetter}
                                    helperText={errors.coverLetter}
                                    disabled={isSubmitting}
                                    InputProps={{
                                        sx: { bgcolor: 'white' }
                                    }}
                                />
                            </Grid>

                            {/* Terms and Conditions */}
                            <Grid item xs={12}>
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            name="termsAccepted"
                                            checked={formData.termsAccepted}
                                            onChange={handleChange}
                                            disabled={isSubmitting}
                                            color="primary"
                                        />
                                    }
                                    label={
                                        <Typography variant="body2">
                                            I confirm that the information provided is accurate and I agree to the 
                                            <Button 
                                                variant="text" 
                                                size="small" 
                                                sx={{ textTransform: 'none', p: 0, ml: 0.5 }}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    // Open terms modal
                                                }}
                                            >
                                                Terms & Conditions
                                            </Button>
                                        </Typography>
                                    }
                                />
                                {errors.termsAccepted && (
                                    <Typography variant="caption" color="error" sx={{ display: 'block', mt: 1 }}>
                                        {errors.termsAccepted}
                                    </Typography>
                                )}
                            </Grid>

                            {/* Additional Information */}
                            <Grid item xs={12}>
                                <Alert severity="info" sx={{ bgcolor: '#e0f2fe' }}>
                                    <Typography variant="body2">
                                        <strong>Note:</strong> 
                                        <ul style={{ margin: '8px 0 0 0', paddingLeft: '20px' }}>
                                            <li>Ensure your resume is up-to-date</li>
                                            <li>Tailor your cover letter for this specific position</li>
                                            <li>You will receive a confirmation email upon submission</li>
                                            <li>Application cannot be edited after submission</li>
                                        </ul>
                                    </Typography>
                                </Alert>
                            </Grid>
                        </Grid>
                    </Box>
                )}
            </DialogContent>

            {!isSuccess && (
                <DialogActions sx={{ 
                    p: 3, 
                    bgcolor: '#f8f9fa', 
                    borderTop: '1px solid #e0e0e0',
                    justifyContent: 'space-between'
                }}>
                    <Button
                        variant="outlined"
                        onClick={() => {
                            if (!isSubmitting) {
                                resetForm();
                                onClose();
                            }
                        }}
                        disabled={isSubmitting}
                    >
                        Cancel
                    </Button>
                    
                    <Box sx={{ display: 'flex', gap: 2 }}>
                        <Button
                            variant="outlined"
                            onClick={resetForm}
                            disabled={isSubmitting}
                            startIcon={<FileTextIcon size={18} />}
                        >
                            Clear Form
                        </Button>
                        
                        <Button
                            variant="contained"
                            onClick={handleSubmit}
                            disabled={isSubmitting}
                            sx={{
                                bgcolor: '#800020',
                                '&:hover': { bgcolor: '#600018' },
                                minWidth: 120
                            }}
                        >
                            {isSubmitting ? "Submitting..." : "Submit Application"}
                        </Button>
                    </Box>
                </DialogActions>
            )}
        </Dialog>
    );
};

export default ApplicationForm;