import React, { useEffect, useState } from 'react';
import { Box, Typography, Button, IconButton } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import HomeIcon from '@mui/icons-material/Home';
import ArticleIcon from '@mui/icons-material/Article'; 
import { Link } from 'react-router-dom';
import heroImage from '../../assets/hero.png';
import Aboutsection from '../Aboutsection/Aboutsection';
import TeamCarousel from '../TeamCarousel/TeamCarousel';
import Footer from '../Footer/Footer';
import { getAboutData } from '../../services/aboutService';

const Aboutpage = () => {
  const theme = useTheme();
  const [about, setAbout] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const data = await getAboutData();
        setAbout(data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load about data');
        setLoading(false);
      }
    };
    fetchAbout();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;
  if (!about) return <div>No data found</div>;

  return (
    <Box
      sx={{
        backgroundColor: '#fffcef',  
        color: 'black',
        minHeight: '100vh',
        width: '100vw',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        px: { xs: 3, md: 8 },
        py: 4,
      }}
    >

      {/* Top Logo + Navigation */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography
          variant="h5"
          component={Link}
          to="/dashboard"
          sx={{
            fontWeight: 800,
            letterSpacing: "-0.5px",
            textDecoration: "none",
            cursor: "pointer",
            display: "inline-block",
          }}
        >
          <Box component="span" sx={{ color: "#800020" }}>Job</Box>      
          <Box component="span" sx={{ color: "black" }}>Vibes</Box>
        </Typography>

        {/* Navigation Icons */}
        <Box>
          <IconButton
            component={Link}
            to="/dashboard"
            sx={{
              color: 'black',
              mr: 2,
              '&:hover': {
                color: '#800020',     // UPDATED
              },
            }}
          >
            <HomeIcon />
          </IconButton>

          <IconButton
            component={Link}
            to="/blogs"
            sx={{
              color: 'black',
              mr: 2,
              '&:hover': {
                color: '#800020',     // UPDATED
              },
            }}
          >
            <ArticleIcon />
          </IconButton>
        </Box>
      </Box>

      {/* Hero Content */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: 'center',
          justifyContent: 'space-between',
          flexGrow: 1,
          mt: { xs: 6, md: 12 },
        }}
      >

        {/* Left Text Content */}
        <Box sx={{ textAlign: { xs: 'center', md: 'left' }, maxWidth: '600px' }}>
          <Typography
            variant="h2"
            sx={{
              color: "#800020",      // UPDATED
              mb: 2,
              fontFamily: "Dancing Script, cursive",
            }}
          >
            Find Your Dream Job with the Right Vibe!
          </Typography>

          <Typography variant="h6" sx={{ mb: 4, color: 'black' }}>
            Connecting job seekers with the right opportunities
          </Typography>

          <Button
            variant="contained"
            sx={{
              backgroundColor: '#800020',   // UPDATED
              color: 'white',
              fontWeight: 'bold',
              textTransform: 'none',
              px: 4,
              py: 1.5,
              borderRadius: 2,
              '&:hover': {
                backgroundColor: '#660018', // darker shade for hover
              },
            }}
          >
            Get Started
          </Button>
        </Box>

        {/* Right Image */}
        <Box
          component="img"
          src={heroImage}
          alt="Hero Image"
          sx={{
            width: { xs: '100%', md: '40%' },
            mt: { xs: 4, md: 0 },
            borderRadius: 2,
          }}
        />
      </Box>

      <Aboutsection />
      <TeamCarousel />
      <Footer />
    </Box>
  );
};

export default Aboutpage;
