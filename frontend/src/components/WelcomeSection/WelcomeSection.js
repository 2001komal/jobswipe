import React, { useEffect, useState } from 'react';
import { Box, Typography, AppBar, Toolbar, Link as MuiLink } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import InfoIcon from '@mui/icons-material/Info';

import { Link as RouterLink } from 'react-router-dom';

import BlogCarousel from '../BlogCarousel/BlogCarousel';
import Footer from '../Footer/Footer';
import { getBlogsPosts } from '../../services/blogsService';

const WelcomeSection = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const data = await getBlogsPosts();
        setBlogs(data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load blogs');
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  if (loading) return <div>Loading blogs...</div>;
  if (error) return <div>{error}</div>;

  return (
    <Box
      sx={{
        backgroundColor: '#fffcef',  // UPDATED
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        px: 0,
        py: 0,
      }}
    >

      {/* --- Top Navigation --- */}
      <AppBar 
        position="static" 
        sx={{ 
          bgcolor: '#fffcef',         // UPDATED
          boxShadow: 'none', 
          borderBottom: '1px solid #80002040' 
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between', maxWidth: 'lg', width: '100%', margin: '0 auto' }}>
          
          {/* Logo */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, ml: -15 }}>
            <Typography 
              component={RouterLink}
              to="/dashboard"
              variant="h6"
              sx={{ 
                color: '#800020',     
                fontWeight: 900,
                fontSize: 30,
                fontFamily: 'monospace',
                textDecoration: 'none',
                letterSpacing: 1.5 
              }}
            >
              <Box component="span" sx={{ color: '#800020' }}>Job</Box>
              <Box component="span" sx={{ color: 'black' }}>Vibes</Box> 
            </Typography>
          </Box>

          {/* Navigation Links */}
          <Box sx={{ display: 'flex', gap: 2 }}>

      
       {/* Home */}
<MuiLink
  href="/dashboard"
  underline="none"
  sx={{
    color: 'black',
    display: 'flex',
    alignItems: 'center',
    ml: 2,
    '&:hover': { color: '#800020' },
  }}
>
  <HomeIcon sx={{ fontSize: 26, mr: 1 }} />   {/* EXACT MATCH */}
</MuiLink>


{/* About */}
<MuiLink
  href="/about"
  underline="none"
  sx={{
    color: 'black',
    display: 'flex',
    alignItems: 'center',
    ml: 2,
    '&:hover': { color: '#800020' },
  }}
>
  <InfoIcon sx={{ fontSize: 26, mr: 1 }} />
</MuiLink>


          </Box>
        </Toolbar>
      </AppBar>

      {/* --- Main Content --- */}
      <Box
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          px: 2,
          py: { xs: 6, md: 10 },
          maxWidth: 'xl',
          width: '100%',
        }}
      >

        {/* Title */}
        <Typography
          variant="h1"
          sx={{
            color: '#800020',        // UPDATED
            fontFamily: 'Cermentis',
            fontStyle: 'italic',
            fontSize: { xs: '3rem', md: '5rem' },
            mb: 2.5,
            textAlign: 'center',
          }}
        >
          Welcome to JobVibes Blogs
        </Typography>

        {/* Subtitle */}
        <Typography
          variant="body1"
          sx={{
            color: 'black',           // UPDATED
            fontSize: { xs: '1.2rem', md: '1.5rem' },
            fontStyle: 'italic',
            textAlign: 'center',
            maxWidth: 800,
            lineHeight: 1.5,
            mb: { xs: 5, md: 10 },
          }}
        >
          "Discover careers that match your skills. Stay inspired, stay in the vibe — only on JobVibes."
        </Typography>

        {/* Blog Carousel */}
        <Box sx={{ width: '100%', mb: 5 }}>
          <BlogCarousel />
        </Box>

        {/* Blog Posts */}
        <Box sx={{ width: '100%', px: 2 }}>
          {blogs.map((blog) => (
            <Box key={blog.id} sx={{ mb: 4, p: 2, borderRadius: 2, boxShadow: 1 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                {blog.title}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                By {blog.author} on {new Date(blog.date).toLocaleDateString()}
              </Typography>
              <Typography variant="body1" sx={{ mb: 2 }}>
                {blog.content}
              </Typography>
              <MuiLink component={RouterLink} to={`/blog/${blog.id}`} variant="body2" sx={{ color: '#800020', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                Read more
              </MuiLink>
            </Box>
          ))}
        </Box>
      </Box>

      {/* --- Footer --- */}
      <Box sx={{ width: '100%', borderTop: '1px solid #80002040', paddingTop: '30px' }}>
        <Footer />
      </Box>

    </Box>
  );
};

export default WelcomeSection;
