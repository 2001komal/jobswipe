import React from 'react';
import { Box, Typography, Grid } from '@mui/material';
import { motion } from 'framer-motion';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import InsightsIcon from '@mui/icons-material/Insights';
import VpnKeyIcon from '@mui/icons-material/VpnKey';
import ComputerIcon from '@mui/icons-material/Computer';
import DashboardIcon from '@mui/icons-material/Dashboard';
import BookmarkAddedIcon from '@mui/icons-material/BookmarkAdded';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import SwipeIcon from '@mui/icons-material/Swipe'; // For AI Job Matching

// 8 Features List
const features = [
  {
    title: 'Gamification & Rewards',
    description: 'Earn badges, points, and exclusive access by completing tasks and engaging with the platform. Make job hunting fun!',
    icon: EmojiEventsIcon,
    color: '#00a86b',
  },
  {
    title: 'AI Vibe Matching',
    description: 'Beyond keywords! Our AI matches your video profile and cultural fit to jobs that truly match your "Vibe."',
    icon: SwipeIcon,
    color: '#3498db',
  },
  {
    title: 'Resume Parsing & Score',
    description: 'Automatic resume analysis, verification, and scoring to give employers trusted, structured candidate data instantly.',
    icon: ComputerIcon,
    color: '#e74c3c',
  },
  {
    title: 'Social & One-Tap Login',
    description: 'Quickly sign up or log in using social accounts (Google, LinkedIn) for a seamless, hassle-free experience.',
    icon: VpnKeyIcon,
    color: '#f39c12',
  },
  {
    title: 'Applicant & Engagement Analytics',
    description: 'Employers gain deep insights into job post performance, applicant engagement, and candidate funnels.',
    icon: InsightsIcon,
    color: '#9b59b6',
  },
  {
    title: 'Saved Jobs & Alerts',
    description: 'Never miss an opportunity. Save your favorite jobs and get instant, personalized notifications for new matches.',
    icon: BookmarkAddedIcon,
    color: '#1abc9c',
  },
];

// Feature Card Component
const FeatureCard = ({ feature, index }) => {
  const IconComponent = feature.icon;

  return (
    <Grid item xs={6} sm={6} md={3}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <Box
          sx={{
            p: 3,
            borderRadius: 3,
            backgroundColor: '#fffcef',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            border: '1px solid #800020',
            boxShadow: '0 8px 30px rgba(0,0,0,0.05)',
            transition: 'all 0.3s ease',
            '&:hover': {
              transform: 'translateY(-8px)',
              boxShadow: '0 12px 40px rgba(0,168,107,0.15)',
              border: `1px solid ${feature.color}`,
            },
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 60,
              height: 60,
              borderRadius: '50%',
              mb: 2,
              backgroundColor: feature.color, // Icon background color
              color: '#fff',
              boxShadow: `0 4px 15px ${feature.color}50`,
            }}
          >
            <IconComponent sx={{ fontSize: 32 }} />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#333', mb: 1 }}>
            {feature.title}
          </Typography>
          <Typography variant="body2" sx={{ color: '#666' }}>
            {feature.description}
          </Typography>
        </Box>
      </motion.div>
    </Grid>
  );
};

const FeaturesSection = () => {
  return (
    <Box
      component="section"
      sx={{
        py: 10,
        px: { xs: 3, md: 6 },
        backgroundColor: '#fffcef', // Light background for contrast
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
  <Typography
  variant="h2"
  align="center"
  sx={{
    fontWeight: 800,
    mb: 1,
    fontSize: { xs: 30, md: 45 },
  }}
>
  <Box
    component="span"
    sx={{
      background: 'linear-gradient(90deg, #800020)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      fontFamily: 'cursive',
    }}
  >
    JobVibes
  </Box>
  :{" "}
  <Box
    component="span"
    sx={{
      fontFamily: 'cursive', 
      color: '#131212ff', 
      fontWeight: 700,
      mb: 2,
      fontSize: { xs: 28, md: 36 }
    }}
  >
    The Future of Authentic Hiring
  </Box>
</Typography>


        <Typography
          align="center"
          sx={{
                fontStyle: "italic",
                fontWeight: 400,
                color: "#555",
                mb: 4,
                lineHeight: 1.4,
                fontSize: { xs: 20, md: 24 },
              }}
        >
          Discover what makes JobVibes the smart choice for candidates and employers alike.
        </Typography>
      </motion.div>

      <Grid container spacing={2} justifyContent="center">
        {features.map((feature, index) => (
          <FeatureCard key={index} feature={feature} index={index} />
        ))}
      </Grid>
    </Box>
  );
};

export default FeaturesSection;