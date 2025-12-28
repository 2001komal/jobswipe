import React from "react";
import { 
  Box, Typography, Avatar, Button, Chip, Paper, Divider, Grid, IconButton,
  Container, Stack, LinearProgress, Card, CardContent, List, ListItem,
  ListItemIcon, ListItemText
} from "@mui/material";
import { useState } from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, TextField } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import WorkIcon from "@mui/icons-material/Work";
import SchoolIcon from "@mui/icons-material/School";
import CloseIcon from "@mui/icons-material/Close";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LanguageIcon from "@mui/icons-material/Language";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import StarIcon from "@mui/icons-material/Star";
import BadgeIcon from "@mui/icons-material/Badge";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import DownloadIcon from "@mui/icons-material/Download";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";
import ShareIcon from "@mui/icons-material/Share";
import MoreVertIcon from "@mui/icons-material/MoreVert";

import { keyframes } from "@mui/system";

// Animations
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const slideIn = keyframes`
  from { transform: translateX(-20px); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
`;

const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
`;

function ProfessionalProfilePage({ user, onClose }) {

  const skills = [
    "React", "Node.js", "JavaScript", "UI/UX",
    "MongoDB", "AWS", "TypeScript", "Docker"
  ];

  const experience = [
    {
      title: "Senior Software Engineer",
      company: "Tech Solutions Inc.",
      period: "2020 - Present",
      description:
        "Leading frontend development team, implementing scalable solutions.",
      achievements: [
        "Increased application performance by 40%",
        "Led a team of 5 developers",
        "Implemented CI/CD pipeline",
      ],
    },
    {
      title: "Frontend Developer",
      company: "Digital Innovations",
      period: "2018 - 2020",
      description:
        "Developed responsive web applications using React and Redux.",
      achievements: [
        "Built 10+ client projects",
        "Improved page load speed by 60%",
        "Mentored junior developers",
      ],
    },
  ];
const [openProfileEdit, setOpenProfileEdit] = React.useState(false);

  const stats = [
    { label: "Profile Views", value: "1.2K", change: "+12%" },
    { label: "Post Impressions", value: "45K", change: "+23%" },
    { label: "Search Appearances", value: "890", change: "+8%" },
  ];
  const handleDownloadCV = () => {
  const link = document.createElement('a');
  link.href = user?.resumeUrl || "/sample-cv.pdf";
  link.download = "Komal-Kumari-CV.pdf";
  link.click();
};
const handleShare = () => {
  navigator.clipboard.writeText(window.location.href);
  alert("Profile link copied!");
};
const [image, setImage] = useState(user?.image);

const handleImageChange = (e) => {
  const file = e.target.files[0];
  if (file) {
    setImage(URL.createObjectURL(file));
  }
};

const [openSummary, setOpenSummary] = React.useState(false);
const [openExperience, setOpenExperience] = React.useState(false);
const [openSkill, setOpenSkill] = React.useState(false);

const [summaryText, setSummaryText] = React.useState("");
const [newExperience, setNewExperience] = React.useState("");
const [expCompany, setExpCompany] = React.useState("");
const [expPeriod, setExpPeriod] = React.useState("");
const [expDesc, setExpDesc] = React.useState("");
const [newSkill, setNewSkill] = React.useState("");

  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        bgcolor: "rgba(0,0,0,0.9)",
       zIndex: 1200,
        overflowY: "auto",
        animation: `${fadeIn} 0.4s ease-out`,
      }}
    >
      {/* Close Button */}
      <IconButton
        onClick={onClose}
        sx={{
          position: "fixed",
          right: 40,
          top: 40,
          zIndex: 10000,
          bgcolor: "rgba(255,255,255,0.1)",
          border: "1px solid rgba(255,255,255,0.2)",
          color: "white",
          width: 56,
          height: 56,
          borderRadius: "50%",
          "&:hover": {
            bgcolor: "rgba(255,255,255,0.2)",
            transform: "rotate(90deg) scale(1.1)",
          },
        }}
      >
        <CloseIcon sx={{ fontSize: 28 }} />
      </IconButton>

      {/* Content */}
      <Container maxWidth="xl" sx={{ py: 6 }}>
        <Paper
          elevation={0}
          sx={{
            borderRadius: 4,
            overflow: "hidden",
            bgcolor: "white",
            boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)",
            animation: `${slideIn} 0.5s ease-out`,
          }}
        >
          {/* HEADER */}
          <Box
            sx={{
              height: 320,
              background:
                "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
              position: "relative",
            }}
          >
            {/* Profile Avatar + Details */}
            <Box
              sx={{
                position: "absolute",
                bottom: 50,
                left: 50,
                display: "flex",
                alignItems: "flex-start",
                gap: 4,
                width: "calc(100% - 100px)",
                flexWrap: "wrap",
                overflow: "visible",
                minWidth: 0,
              }}
            >
              <Avatar
                src={user?.profileImage}
                sx={{
                  width: 160,
                  height: 160,
                  border: "8px solid white",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
                }}
              />

              {/* Name + Title + Location */}
              <Box sx={{ flex: 1, minWidth: 260 }}>
                <Typography
                  variant="h2"
                  color="white"
                  sx={{
                    textShadow: "0 4px 20px rgba(0,0,0,0.4)",
                    fontSize: { xs: "2rem", md: "3.2rem" },
                    fontWeight: 800,
                  }}
                >
                  {user?.name || "Komal Kumari"}
                </Typography>

                <Typography
                  variant="h4"
                  color="rgba(26, 23, 23, 0.95)"
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    mt: 1,
                    flexWrap: "wrap",
                  }}
                >
                  <WorkIcon sx={{ fontSize: 28 }} />
                  Senior Full Stack Developer
                </Typography>

                {/* ⭐⭐ FIX: Location will now never get cut */}
                <Typography
                  variant="h5"
                  color="rgba(19, 18, 18, 0.85)"
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    mt: 3,
                    flexWrap: "wrap",
                    maxWidth: "100%",
                    wordBreak: "break-word",
                  }}
                >
                  <LocationOnIcon sx={{ fontSize: 24 }} />
                  San Francisco, CA • Open to Opportunities
                </Typography>
              </Box>

              {/* ACTION BUTTONS */}
              <Box
                sx={{
                  mb: 3,
                  display: "flex",
                  gap: 3,
                  flexWrap: "wrap",
                  maxWidth: "100%",
                }}
              >
                {/* BUTTON CODE SAME */}
            <Button
  variant="contained"
  startIcon={<DownloadIcon />}
  onClick={handleDownloadCV}
  sx={{
    bgcolor: "white",
    color: "#667eea",
    fontWeight: 700,
    px: 4,
    py: 1.5,
    borderRadius: 3,
  }}
>
  Download CV
</Button>


           <Button
  variant="outlined"
  startIcon={<EditIcon />}
  onClick={() => setOpenProfileEdit(true)}
  sx={{
    borderColor: "rgba(255,255,255,0.8)",
    color: "white",
    fontWeight: 700,
    px: 4,
    py: 1.5,
    borderRadius: 3,
  }}
>
  Edit Profile
</Button>

<IconButton sx={{ color: "white" }} onClick={handleShare}>
  <ShareIcon />
</IconButton>


                <IconButton sx={{ color: "white" }}>
                  <MoreVertIcon />
                </IconButton>
              </Box>
            </Box>
          </Box>

          {/* STATS */}
          <Box sx={{ bgcolor: "#080a0d", py: 3, px: 6 }}>
            <Grid container spacing={4}>
              {stats.map((stat, i) => (
                <Grid key={i} item xs={12} sm={4}>
                  <Box textAlign="center">
                    <Typography variant="h3" fontSize="2rem">
                      {stat.value}
                    </Typography>
                    <Typography variant="body2">{stat.label}</Typography>
                    <Typography color="#FEEAC9">{stat.change} this month</Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>


          {/* Main Content Area */}
          <Box sx={{ p: 6 }}>
            <Grid container spacing={5}>
              {/* Left Column - 70% */}
              <Grid item xs={12} lg={8}>
                {/* Professional Summary */}
                <Card elevation={0} sx={{ 
                  borderRadius: 3, 
                  mb: 5,
                  border: 'none',
                  bgcolor: 'white',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                  animation: `${fadeIn} 0.6s ease-out 0.3s both`
                }}>
                  <CardContent sx={{ p: 5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                      <Typography variant="h4" fontWeight={800} sx={{ 
                        color: '#2d3748',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2
                      }}>
                        <BadgeIcon sx={{ fontSize: 32, color: '#667eea' }} />
                        Professional Summary
                      </Typography>
                  <Button
  variant="text"
  startIcon={<EditIcon />}
  sx={{ textTransform: 'none', fontWeight: 600 }}
  onClick={() => setOpenSummary(true)}
>
  Edit summary
</Button>

                    </Box>
                    <Typography variant="body1" sx={{ 
                      color: '#4a5568', 
                      lineHeight: 1.9,
                      fontSize: '1.1rem',
                      textAlign: 'justify'
                    }}>
                      Passionate Full Stack Developer with 8+ years of experience building scalable web applications. 
                      Specialized in React, Node.js, and cloud technologies. Proven track record of leading development 
                      teams and delivering high-quality software solutions. Strong advocate for clean code, agile 
                      methodologies, and continuous learning.
                    </Typography>
                  </CardContent>
                </Card>

                {/* Work Experience - Premium Style */}
                <Card elevation={0} sx={{ 
                  borderRadius: 3, 
                  mb: 5,
                  border: 'none',
                  bgcolor: 'white',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                  animation: `${fadeIn} 0.6s ease-out 0.4s both`
                }}>
                  <CardContent sx={{ p: 5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4 }}>
                      <Typography variant="h4" fontWeight={800} sx={{ 
                        color: '#2d3748',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2
                      }}>
                        <BusinessCenterIcon sx={{ fontSize: 32, color: '#667eea' }} />
                        Work Experience
                      </Typography>
                 <Button
  variant="text"
  startIcon={<AddIcon />}
  sx={{ textTransform: 'none', fontWeight: 600 }}
  onClick={() => setOpenExperience(true)}
>
  Add experience
</Button>

                    </Box>
                    
                    {experience.map((job, idx) => (
                      <Box key={idx} sx={{ 
                        mb: 5,
                        pb: 4,
                        borderBottom: idx < experience.length - 1 ? '2px dashed' : 'none',
                        borderColor: '#e2e8f0'
                      }}>
                        <Grid container spacing={3}>
                          <Grid item xs={12} md={3}>
                            <Chip 
                              label={job.period} 
                              icon={<CalendarTodayIcon />}
                              sx={{ 
                                bgcolor: '#ebf8ff', 
                                color: '#2b6cb0',
                                fontWeight: 700,
                                fontSize: '0.9rem',
                                height: 40,
                                px: 2
                              }}
                            />
                          </Grid>
                          <Grid item xs={12} md={9}>
                            <Typography variant="h5" fontWeight={800} color="#2d3748" gutterBottom>
                              {job.title}
                            </Typography>
                            <Typography variant="h6" color="#4a5568" sx={{ 
                              display: 'flex', 
                              alignItems: 'center', 
                              gap: 1,
                              mb: 2
                            }}>
                              <BusinessCenterIcon fontSize="small" />
                              {job.company}
                            </Typography>
                            <Typography variant="body1" sx={{ 
                              color: '#718096', 
                              mb: 3,
                              lineHeight: 1.8
                            }}>
                              {job.description}
                            </Typography>
                            
                            <List dense>
                              {job.achievements.map((achievement, aIdx) => (
                                <ListItem key={aIdx} sx={{ py: 0.5 }}>
                                  <ListItemIcon sx={{ minWidth: 36 }}>
                                    <CheckCircleIcon sx={{ color: '#48bb78', fontSize: 20 }} />
                                  </ListItemIcon>
                                  <ListItemText 
                                    primary={achievement}
                                    primaryTypographyProps={{ 
                                      variant: 'body2',
                                      color: '#4a5568'
                                    }}
                                  />
                                </ListItem>
                              ))}
                            </List>
                          </Grid>
                        </Grid>
                      </Box>
                    ))}
                  </CardContent>
                </Card>

                {/* Skills Section - Premium Tags */}
                <Card elevation={0} sx={{ 
                  borderRadius: 3,
                  border: 'none',
                  bgcolor: 'white',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                  animation: `${fadeIn} 0.6s ease-out 0.5s both`
                }}>
                  <CardContent sx={{ p: 5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4 }}>
                      <Typography variant="h4" fontWeight={800} sx={{ 
                        color: '#2d3748',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2
                      }}>
                        <StarIcon sx={{ fontSize: 32, color: '#667eea' }} />
                        Technical Skills
                      </Typography>
                   <Button
  variant="text"
  startIcon={<AddIcon />}
  sx={{ textTransform: 'none', fontWeight: 600 }}
  onClick={() => setOpenSkill(true)}
>
  Add skills
</Button>

                    </Box>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                      {skills.map((skill, index) => (
                        <Chip
                          key={index}
                          label={skill}
                          icon={<ArrowRightAltIcon />}
                          onClick={() => {}}
                          sx={{
                            bgcolor: index < 3 ? '#667eea' : '#edf2f7',
                            color: index < 3 ? 'white' : '#2d3748',
                            fontWeight: 700,
                            px: 3,
                            py: 2,
                            fontSize: '1rem',
                            borderRadius: 2,
                            '&:hover': {
                              bgcolor: index < 3 ? '#764ba2' : '#e2e8f0',
                              transform: 'translateY(-3px) scale(1.05)',
                              boxShadow: '0 10px 20px rgba(0,0,0,0.1)',
                              transition: 'all 0.3s ease'
                            }
                          }}
                        />
                      ))}
                    </Box>
                  </CardContent>
                </Card>

                {/* Featured Projects Section - Now in LEFT COLUMN */}
                <Card elevation={0} sx={{ 
                  borderRadius: 3,
                  mb: 5,
                  border: 'none',
                  bgcolor: 'white',
                  boxShadow: '0 4px 20px  rgba(166, 30, 30, 0.08)',
                  animation: `${fadeIn} 0.6s ease-out 0.6s both`
                }}>
                  <CardContent sx={{ p: 5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4 }}>
                      <Typography variant="h4" fontWeight={800} sx={{ 
                        color: '#2d3748',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2
                      }}>
                        <BusinessCenterIcon sx={{ fontSize: 32, color: '#667eea' }} />
                        Featured Projects
                      </Typography>
                      <Button
                        variant="text"
                        startIcon={<AddIcon />}
                        sx={{ textTransform: 'none', fontWeight: 600 }}
                      >
                        Add project
                      </Button>
                    </Box>
                    
                    <Grid container spacing={4}>
                      <Grid item xs={12} md={6}>
                        <Card sx={{ borderRadius: 3, overflow: 'hidden', height: '100%' }}>
                          <CardContent sx={{ p: 4 }}>
                            <Typography variant="h6" fontWeight={700} color="#9cbbf1ff" gutterBottom>
                              E-Commerce Platform
                            </Typography>
                            <Typography variant="body2" color="#718096" sx={{ mb: 3 }}>
                              Full-stack e-commerce solution with React, Node.js, and MongoDB
                            </Typography>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
                              <Chip label="React" size="small" />
                              <Chip label="Node.js" size="small" />
                              <Chip label="MongoDB" size="small" />
                              <Chip label="AWS" size="small" />
                            </Box>
                            <Button variant="outlined" fullWidth>
                              View Details
                            </Button>
                          </CardContent>
                        </Card>
                      </Grid>
                      
                      <Grid item xs={12} md={6}>
                        <Card sx={{ borderRadius: 3, overflow: 'hidden', height: '100%' }}>
                          <CardContent sx={{ p: 4 }}>
                            <Typography variant="h6" fontWeight={700} color="#9cbbf1ff" gutterBottom>
                              Healthcare Dashboard
                            </Typography>
                            <Typography variant="body2" color="#718096" sx={{ mb: 3 }}>
                              Real-time patient monitoring system with data visualization
                            </Typography>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
                              <Chip label="TypeScript" size="small" />
                              <Chip label="D3.js" size="small" />
                              <Chip label="Express" size="small" />
                              <Chip label="PostgreSQL" size="small" />
                            </Box>
                            <Button variant="outlined" fullWidth>
                              View Details
                            </Button>
                          </CardContent>
                        </Card>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>

                {/* Achievements Section - Now in LEFT COLUMN */}
                <Card elevation={0} sx={{ 
                  borderRadius: 3,
                  mb: 5,
                  border: 'none',
                  bgcolor: 'white',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                  animation: `${fadeIn} 0.6s ease-out 0.7s both`
                }}>
                  <CardContent sx={{ p: 5 }}>
                    <Typography variant="h4" fontWeight={800} gutterBottom sx={{ 
                      color: '#2d3748',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                      mb: 4
                    }}>
                      <StarIcon sx={{ fontSize: 32, color: '#667eea' }} />
                      Achievements & Awards
                    </Typography>
                    
                    <List>
                      <ListItem sx={{ px: 0, py: 2 }}>
                        <ListItemIcon>
                          <StarIcon sx={{ color: '#f6ad55' }} />
                        </ListItemIcon>
                        <ListItemText 
                          primary="Employee of the Year 2022"
                          secondary="Tech Solutions Inc. • Awarded for exceptional leadership and project delivery"
                          primaryTypographyProps={{ fontWeight: 700, color: '#2d3748' }}
                          secondaryTypographyProps={{ color: '#718096' }}
                        />
                      </ListItem>
                      
                      <ListItem sx={{ px: 0, py: 2 }}>
                        <ListItemIcon>
                          <StarIcon sx={{ color: '#f6ad55' }} />
                        </ListItemIcon>
                        <ListItemText 
                          primary="Best Open Source Contributor"
                          secondary="GitHub • 2021 • 500+ contributions to React ecosystem"
                          primaryTypographyProps={{ fontWeight: 700, color: '#2d3748' }}
                          secondaryTypographyProps={{ color: '#718096' }}
                        />
                      </ListItem>
                      
                      <ListItem sx={{ px: 0, py: 2 }}>
                        <ListItemIcon>
                          <StarIcon sx={{ color: '#f6ad55' }} />
                        </ListItemIcon>
                        <ListItemText 
                          primary="Innovation Award"
                          secondary="Digital Innovations • 2019 • For developing patent-pending algorithm"
                          primaryTypographyProps={{ fontWeight: 700, color: '#2d3748' }}
                          secondaryTypographyProps={{ color: '#718096' }}
                        />
                      </ListItem>
                    </List>
                  </CardContent>
                </Card>
              </Grid>

              {/* Right Column - 30% */}
              <Grid item xs={12} lg={4}>
                {/* Contact Card - Premium */}
                <Card elevation={0} sx={{ 
                  borderRadius: 3, 
                  mb: 5,
                  border: 'none',
                  bgcolor: 'white',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                  position: 'sticky',
                  top: 20,
                  animation: `${fadeIn} 0.6s ease-out 0.3s both`
                }}>
                  <CardContent sx={{ p: 4 }}>
                    <Typography variant="h5" fontWeight={800} gutterBottom sx={{ color: '#2d3748', mb: 3 }}>
                      Contact Information
                    </Typography>
                    
                    <List sx={{ '& .MuiListItem-root': { px: 0, py: 2 } }}>
                      <ListItem>
                        <ListItemIcon sx={{ minWidth: 48 }}>
                          <Box sx={{
                            width: 40,
                            height: 40,
                            borderRadius: 2,
                            bgcolor: '#ebf8ff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}>
                            <EmailIcon sx={{ color: '#2b6cb0' }} />
                          </Box>
                        </ListItemIcon>
                        <ListItemText 
                          primary="Email"
                          secondary="alex.johnson@example.com"
                          primaryTypographyProps={{ color: '#718096', variant: 'body2' }}
                          secondaryTypographyProps={{ color: '#2d3748', fontWeight: 600 }}
                        />
                      </ListItem>
                      
                      <ListItem>
                        <ListItemIcon sx={{ minWidth: 48 }}>
                          <Box sx={{
                            width: 40,
                            height: 40,
                            borderRadius: 2,
                            bgcolor: '#f0fff4',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}>
                            <PhoneIcon sx={{ color: '#38a169' }} />
                          </Box>
                        </ListItemIcon>
                        <ListItemText 
                          primary="Phone"
                          secondary="+1 (555) 123-4567"
                          primaryTypographyProps={{ color: '#718096', variant: 'body2' }}
                          secondaryTypographyProps={{ color: '#2d3748', fontWeight: 600 }}
                        />
                      </ListItem>
                      
                      <ListItem>
                        <ListItemIcon sx={{ minWidth: 48 }}>
                          <Box sx={{
                            width: 40,
                            height: 40,
                            borderRadius: 2,
                            bgcolor: '#fff5f5',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}>
                            <LanguageIcon sx={{ color: '#c53030' }} />
                          </Box>
                        </ListItemIcon>
                        <ListItemText 
                          primary="Portfolio"
                          secondary="alexjohnson.dev"
                          primaryTypographyProps={{ color: '#718096', variant: 'body2' }}
                          secondaryTypographyProps={{ color: '#2d3748', fontWeight: 600 }}
                        />
                      </ListItem>
                    </List>

                    <Divider sx={{ my: 3 }} />

                    {/* Social Links */}
                    <Typography variant="h6" fontWeight={700} gutterBottom sx={{ color: '#2d3748' }}>
                      Connect With Me
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
                  <Button
  variant="contained"
  startIcon={<LinkedInIcon />}
  fullWidth
  onClick={() => window.open(user?.linkedin || "https://linkedin.com", "_blank")}
  sx={{
    bgcolor: '#0077b5',
    textTransform: 'none',
    fontWeight: 600,
    py: 1.5,
    borderRadius: 2,
    '&:hover': { bgcolor: '#006699' }
  }}
>
  LinkedIn
</Button>
<Button
  variant="contained"
  startIcon={<GitHubIcon />}
  fullWidth
  onClick={() => window.open(user?.github || "https://github.com", "_blank")}
  sx={{
    bgcolor: '#ef9393ff',
    textTransform: 'none',
    fontWeight: 600,
    py: 1.5,
    borderRadius: 2,
    '&:hover': { bgcolor: '#f1bebeff' }
  }}
>
  GitHub
</Button>

                    </Box>
                  </CardContent>
                </Card>

                {/* Stats Card */}
                <Card elevation={0} sx={{ 
                  borderRadius: 3,
                  border: 'none',
                  bgcolor: 'white',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                  animation: `${fadeIn} 0.6s ease-out 0.4s both`,
                  mb: 5
                }}>
                  <CardContent sx={{ p: 4 }}>
                    <Typography variant="h5" fontWeight={800} gutterBottom sx={{ color: '#2d3748', mb: 3 }}>
                      Profile Strength
                    </Typography>
                    
                    <Box sx={{ mb: 4 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2" color="#718096">Complete your profile</Typography>
                        <Typography variant="body2" fontWeight={700} color="#48bb78">92%</Typography>
                      </Box>
                      <LinearProgress 
                        variant="determinate" 
                        value={92} 
                        sx={{ 
                          height: 10, 
                          borderRadius: 5,
                          bgcolor: '#e2e8f0',
                          '& .MuiLinearProgress-bar': {
                            bgcolor: '#48bb78',
                            borderRadius: 5,
                            backgroundImage: 'linear-gradient(90deg, #48bb78, #38a169)'
                          }
                        }}
                      />
                    </Box>
                    
                    <Stack spacing={3}>
                      <Box>
                        <Typography variant="body2" color="#718096" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <SchoolIcon fontSize="small" />
                          Education
                        </Typography>
                        <Typography variant="body1" fontWeight={700} color="#2d3748">
                          M.S. Computer Science
                        </Typography>
                        <Typography variant="body2" color="#718096">
                          Stanford University • 2016
                        </Typography>
                      </Box>
                      
                      <Box>
                        <Typography variant="body2" color="#718096" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <WorkIcon fontSize="small" />
                          Total Experience
                        </Typography>
                        <Typography variant="h4" fontWeight={900} color="#667eea">
                          8+ Years
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>

                {/* Education Card - RIGHT COLUMN में रखें */}
                <Card elevation={0} sx={{ 
                  borderRadius: 3,
                  border: 'none',
                  bgcolor: 'white',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                  animation: `${fadeIn} 0.6s ease-out 0.5s both`,
                  mb: 5
                }}>
                  <CardContent sx={{ p: 4 }}>
                    <Typography variant="h5" fontWeight={800} gutterBottom sx={{ color: '#2d3748', mb: 3 }}>
                      <SchoolIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Education
                    </Typography>
                    
                    <List>
                      <ListItem sx={{ px: 0, py: 2 }}>
                        <ListItemIcon>
                          <SchoolIcon color="primary" />
                        </ListItemIcon>
                        <ListItemText 
                          primary="M.S. Computer Science"
                          secondary="Stanford University • 2016 • GPA: 3.9/4.0"
                          primaryTypographyProps={{ fontWeight: 700, color: '#2d3748' }}
                          secondaryTypographyProps={{ color: '#718096' }}
                        />
                      </ListItem>
                      
                      <ListItem sx={{ px: 0, py: 2 }}>
                        <ListItemIcon>
                          <SchoolIcon color="primary" />
                        </ListItemIcon>
                        <ListItemText 
                          primary="B.S. Software Engineering"
                          secondary="MIT • 2014 • GPA: 3.8/4.0"
                          primaryTypographyProps={{ fontWeight: 700, color: '#2d3748' }}
                          secondaryTypographyProps={{ color: '#718096' }}
                        />
                      </ListItem>
                    </List>
                  </CardContent>
                </Card>

                {/* Languages Section - RIGHT COLUMN में रखें */}
                <Card elevation={0} sx={{ 
                  borderRadius: 3,
                  border: 'none',
                  bgcolor: 'white',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                  animation: `${fadeIn} 0.6s ease-out 0.6s both`,
                  mb: 5
                }}>
                  <CardContent sx={{ p: 4 }}>
                    <Typography variant="h5" fontWeight={800} gutterBottom sx={{ color: '#2d3748', mb: 3 }}>
                      <LanguageIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Languages
                    </Typography>
                    
                    <Stack spacing={3}>
                      <Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                          <Typography variant="body1" fontWeight={600} color="#2d3748">English</Typography>
                          <Typography variant="body2" color="#718096">Native</Typography>
                        </Box>
                        <LinearProgress variant="determinate" value={100} sx={{ height: 8, borderRadius: 4 }} />
                      </Box>
                      
                      <Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                          <Typography variant="body1" fontWeight={600} color="#2d3748">Spanish</Typography>
                          <Typography variant="body2" color="#718096">Professional</Typography>
                        </Box>
                        <LinearProgress variant="determinate" value={75} sx={{ height: 8, borderRadius: 4 }} />
                      </Box>
                      
                      <Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                          <Typography variant="body1" fontWeight={600} color="#2d3748">French</Typography>
                          <Typography variant="body2" color="#718096">Intermediate</Typography>
                        </Box>
                        <LinearProgress variant="determinate" value={50} sx={{ height: 8, borderRadius: 4 }} />
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>

                {/* Certifications Section - RIGHT COLUMN में रखें */}
                <Card elevation={0} sx={{ 
                  borderRadius: 3,
                  border: 'none',
                  bgcolor: 'white',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                  animation: `${fadeIn} 0.6s ease-out 0.7s both`
                }}>
                  <CardContent sx={{ p: 4 }}>
                    <Typography variant="h5" fontWeight={800} gutterBottom sx={{ color: '#2d3748', mb: 3 }}>
                      <CheckCircleIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Certifications
                    </Typography>
                    
                    <Stack spacing={3}>
                      <Paper sx={{ p: 3, borderRadius: 2, bgcolor: '#f7fafc' }}>
                        <Typography variant="h6" fontWeight={700} color="#2d3748" gutterBottom>
                          AWS Certified Solutions Architect
                        </Typography>
                        <Typography variant="body2" color="#718096" gutterBottom>
                          Amazon Web Services
                        </Typography>
                        <Typography variant="body2" color="#48bb78" fontWeight={600}>
                          Issued: 2023 • Valid until: 2026
                        </Typography>
                      </Paper>
                      
                      <Paper sx={{ p: 3, borderRadius: 2, bgcolor: '#f7fafc' }}>
                        <Typography variant="h6" fontWeight={700} color="#2d3748" gutterBottom>
                          React Professional Certification
                        </Typography>
                        <Typography variant="body2" color="#718096" gutterBottom>
                          Meta (Facebook)
                        </Typography>
                        <Typography variant="body2" color="#48bb78" fontWeight={600}>
                          Issued: 2022 • No Expiry
                        </Typography>
                      </Paper>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>
        </Paper>
      </Container>
      {/* //edit form */}
      <Dialog open={openSummary} onClose={() => setOpenSummary(false)} fullWidth maxWidth="sm">
  <DialogTitle>Edit Summary</DialogTitle>
  <DialogContent>
    <TextField
      multiline
      fullWidth
      minRows={5}
      value={summaryText}
      onChange={(e) => setSummaryText(e.target.value)}
      placeholder="Write your professional summary..."
      sx={{ mt: 2 }}
    />
  </DialogContent>
  <DialogActions>
    <Button onClick={() => setOpenSummary(false)}>Cancel</Button>
    <Button variant="contained" onClick={() => setOpenSummary(false)}>Save</Button>
  </DialogActions>
</Dialog>
{/* experience form */}
<Dialog open={openExperience} onClose={() => setOpenExperience(false)} fullWidth maxWidth="sm">
  <DialogTitle>Add Experience</DialogTitle>
  <DialogContent>
    <TextField
      fullWidth
      label="Experience Title"
      value={newExperience}
      onChange={(e) => setNewExperience(e.target.value)}
      sx={{ mt: 2 }}
    />
<TextField
  fullWidth
  label="Company Name"
  value={expCompany}
  onChange={(e) => setExpCompany(e.target.value)}
  sx={{ mt: 2 }}
/>

<TextField
  fullWidth
  label="Time Period (e.g., 2020 - Present)"
  value={expPeriod}
  onChange={(e) => setExpPeriod(e.target.value)}
  sx={{ mt: 2 }}
/>

<TextField
  fullWidth
  label="Work Description"
  multiline
  minRows={4}
  value={expDesc}
  onChange={(e) => setExpDesc(e.target.value)}
  sx={{ mt: 2 }}
/>

  </DialogContent>
  <DialogActions>
    <Button onClick={() => setOpenExperience(false)}>Cancel</Button>
    <Button variant="contained" onClick={() => setOpenExperience(false)}>Save</Button>
  </DialogActions>
</Dialog>


{/* add skills form */}
<Dialog open={openSkill} onClose={() => setOpenSkill(false)} fullWidth maxWidth="xs">
  <DialogTitle>Add Skill</DialogTitle>
  <DialogContent>
    <TextField
      fullWidth
      label="Skill Name"
      value={newSkill}
      onChange={(e) => setNewSkill(e.target.value)}
      sx={{ mt: 2 }}
    />
  </DialogContent>
  <DialogActions>
    <Button onClick={() => setOpenSkill(false)}>Cancel</Button>
    <Button variant="contained" onClick={() => setOpenSkill(false)}>Save</Button>
  </DialogActions>
</Dialog>


{/* edit profile modal */}
<Dialog open={openProfileEdit} onClose={() => setOpenProfileEdit(false)} fullWidth maxWidth="md">
  <DialogTitle>Edit Profile</DialogTitle>
  <DialogContent>

  <TextField label="Name" fullWidth sx={{ mt:2 }} defaultValue={user?.name} />
<TextField label="Title" fullWidth sx={{ mt:2 }} defaultValue="Senior Full Stack Developer" />
<TextField label="Location" fullWidth sx={{ mt:2 }} defaultValue="San Francisco, CA" />
<TextField label="Email" fullWidth sx={{ mt:2 }} defaultValue={user?.email} />
<TextField label="Phone" fullWidth sx={{ mt:2 }} defaultValue={user?.phone} />
<TextField label="Website" fullWidth sx={{ mt:2 }} defaultValue={user?.website} />
<Box sx={{ mt: 2 }}>
  <img
    src={image}
    alt="Profile"
    style={{ width: 120, height: 120, borderRadius: "50%" }}
  />

  <Button variant="contained" component="label" sx={{ mt: 1 }}>
    Change Image
    <input type="file" hidden accept="image/*" onChange={handleImageChange} />
  </Button>
</Box>
<TextField label="LinkedIn" fullWidth sx={{ mt:2 }} defaultValue={user?.linkedin} />
<TextField label="GitHub" fullWidth sx={{ mt:2 }} defaultValue={user?.github} />


    
  </DialogContent>

  <DialogActions>
    <Button onClick={() => setOpenProfileEdit(false)}>Cancel</Button>
    <Button variant="contained" onClick={() => setOpenProfileEdit(false)}>Save</Button>
  </DialogActions>
</Dialog>

    </Box>
  );
}


export default ProfessionalProfilePage;