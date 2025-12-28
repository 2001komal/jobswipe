import React, { useState } from "react";
import Grid from "@mui/material/Grid";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    IconButton,
    Typography,
    Box,
    LinearProgress,
    Alert,
    Card,
    CardContent,
    TextField,
    FormControl,
    InputLabel,
    Select,
    MenuItem
} from "@mui/material";
import {
    X as CloseIcon,
    Upload as UploadIcon,
    FileText as FileTextIcon,
    CheckCircle as CheckCircleIcon,
    AlertCircle as AlertCircleIcon,
    Download as DownloadIcon
} from "lucide-react";

const UpdateResumeModal = ({ open, onClose, currentResume }) => {
    const [file, setFile] = useState(null);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [isUploading, setIsUploading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [resumeVersion, setResumeVersion] = useState("v2.0");
    const [visibility, setVisibility] = useState("public");

    const handleFileSelect = (event) => {
        const selectedFile = event.target.files[0];
        if (selectedFile) {
            // Validate file
            const validTypes = ['application/pdf', 'application/msword', 
                               'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
            const maxSize = 5 * 1024 * 1024; // 5MB

            if (!validTypes.includes(selectedFile.type)) {
                alert("Please upload PDF, DOC, or DOCX files only");
                return;
            }

            if (selectedFile.size > maxSize) {
                alert("File size must be less than 5MB");
                return;
            }

            setFile(selectedFile);
            simulateUpload();
        }
    };

    const simulateUpload = () => {
        setIsUploading(true);
        setUploadProgress(0);
        
        const interval = setInterval(() => {
            setUploadProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setIsUploading(false);
                    setIsSuccess(true);
                    return 100;
                }
                return prev + 10;
            });
        }, 100);
    };

    const handleSubmit = () => {
        // Handle resume update submission
        console.log("Updating resume:", { file, resumeVersion, visibility });
        onClose();
    };

    const handleDownloadCurrent = () => {
        // Handle download current resume
        console.log("Downloading current resume");
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle sx={{ 
                bgcolor: '#800020', 
                color: 'white',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <Typography variant="h6" fontWeight={700}>
                    Update Resume
                </Typography>
                <IconButton onClick={onClose} sx={{ color: 'white' }}>
                    <CloseIcon />
                </IconButton>
            </DialogTitle>

            <DialogContent sx={{ p: 3, bgcolor: '#fffcef' }}>
                {isSuccess ? (
                    <Box sx={{ textAlign: 'center', py: 3 }}>
                        <CheckCircleIcon size={64} color="#10b981" />
                        <Typography variant="h5" sx={{ mt: 2, mb: 1, color: 'black', fontWeight: 700 }}>
                            Resume Updated Successfully!
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Your new resume has been uploaded and is now active.
                        </Typography>
                        <Button
                            variant="contained"
                            sx={{ mt: 3, bgcolor: '#800020' }}
                            onClick={onClose}
                        >
                            Close
                        </Button>
                    </Box>
                ) : (
                    <>
                        {/* Current Resume Info */}
                        {currentResume && (
                            <Card sx={{ mb: 3, bgcolor: '#f8f9fa' }}>
                                <CardContent>
                                    <Typography variant="subtitle1" fontWeight={600} color="black" gutterBottom>
                                        Current Resume
                                    </Typography>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                        <FileTextIcon size={24} color="#666" />
                                        <Box sx={{ flex: 1 }}>
                                            <Typography variant="body2" fontWeight={500}>
                                                {currentResume.name}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                Uploaded: {currentResume.uploadDate} • Size: {currentResume.size}
                                            </Typography>
                                        </Box>
                                        <Button
                                            variant="outlined"
                                            size="small"
                                            startIcon={<DownloadIcon size={16} />}
                                            onClick={handleDownloadCurrent}
                                        >
                                            Download
                                        </Button>
                                    </Box>
                                </CardContent>
                            </Card>
                        )}

                        {/* Upload Section */}
                        <Box
                            onClick={() => document.getElementById('resume-upload').click()}
                            sx={{
                                border: '2px dashed #ccc',
                                borderRadius: 2,
                                p: 4,
                                textAlign: 'center',
                                cursor: 'pointer',
                                bgcolor: 'white',
                                mb: 3,
                                '&:hover': {
                                    bgcolor: '#f8f9fa',
                                    borderColor: '#800020'
                                }
                            }}
                        >
                            <input
                                id="resume-upload"
                                type="file"
                                accept=".pdf,.doc,.docx"
                                onChange={handleFileSelect}
                                style={{ display: 'none' }}
                            />
                            
                            <UploadIcon size={48} color="#666" />
                            
                            <Typography variant="h6" sx={{ mt: 2, mb: 1, color: 'black' }}>
                                {file ? file.name : "Upload New Resume"}
                            </Typography>
                            
                            <Typography variant="body2" color="text.secondary">
                                Click to browse or drag & drop
                            </Typography>
                            
                            <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 1 }}>
                                Max file size: 5MB • Supported: PDF, DOC, DOCX
                            </Typography>

                            {isUploading && (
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
                        </Box>

                   {/* Resume Details */}
<Grid container spacing={2}>
    <Grid item xs={12}>
        <TextField
            fullWidth
            label="Resume Version"
            value={resumeVersion}
            onChange={(e) => setResumeVersion(e.target.value)}
            placeholder="e.g., Updated March 2024"
            helperText="Helps you track different versions"
            sx={{
                '& .MuiInputLabel-root': { color: 'black' },
                '& .MuiOutlinedInput-root': {
                    '& fieldset': { borderColor: 'black' },
                    '&:hover fieldset': { borderColor: 'black' },
                    '&.Mui-focused fieldset': { borderColor: 'black' }
                },
                '& .MuiInputBase-input': { color: 'black' },
                '& .MuiFormHelperText-root': { color: 'black' }
            }}
        />
    </Grid>
    
    <Grid item xs={12}>
        <FormControl fullWidth>
            <InputLabel sx={{ color: 'black' }}>Visibility</InputLabel>
            <Select
                value={visibility}
                label="Visibility"
                onChange={(e) => setVisibility(e.target.value)}
                sx={{
                    '& .MuiSelect-select': { color: 'black' },
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: 'black' },
                    '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'black' },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: 'black' }
                }}
            >
                <MenuItem value="public" sx={{ color: 'white' }}>
                    Public (Visible to all employers)
                </MenuItem>
                <MenuItem value="private" sx={{ color: 'white' }}>
                    Private (Only visible when you apply)
                </MenuItem>
                <MenuItem value="hidden" sx={{ color: 'white' }}>
                    Hidden (Not visible to employers)
                </MenuItem>
            </Select>
        </FormControl>
    </Grid>
</Grid>

                        {/* Tips */}
                        <Alert severity="info" sx={{ mt: 3, bgcolor: '#e0f2fe' }}>
                            <Typography variant="body2">
                                <strong>Tips for a better resume:</strong>
                                <ul style={{ margin: '8px 0 0 0', paddingLeft: '20px' }}>
                                    <li>Keep it to 1-2 pages maximum</li>
                                    <li>Include relevant keywords from job descriptions</li>
                                    <li>Highlight achievements with metrics</li>
                                    <li>Update contact information</li>
                                </ul>
                            </Typography>
                        </Alert>
                    </>
                )}
            </DialogContent>

            {!isSuccess && (
                <DialogActions sx={{ p: 2, bgcolor: '#f8f9fa', borderTop: '1px solid #e0e0e0' }}>
                    <Button onClick={onClose} disabled={isUploading}>
                        Cancel
                    </Button>
                    <Button
                        variant="contained"
                        onClick={handleSubmit}
                        disabled={!file || isUploading}
                        sx={{ bgcolor: '#800020' }}
                    >
                        {isUploading ? "Uploading..." : "Update Resume"}
                    </Button>
                </DialogActions>
            )}
        </Dialog>
    );
};

export default UpdateResumeModal;