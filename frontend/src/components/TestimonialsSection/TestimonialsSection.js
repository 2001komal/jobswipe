import React from 'react';
import styles from './TestimonialsSection.module.css'; 
import { FaStar, FaStarHalfAlt } from 'react-icons/fa'; 
import { Typography } from "@mui/material";

const TestimonialsSection = () => {
  const testimonials = [
    {
      initials: 'RM',
      name: 'Rajesh Mehta',
      title: 'Recruiter, IT Company',
      avatarColor: '#4A90E2',
      quote: "“With JobVibes, I hired two full-stack developers in less than a week. The video-first profiles saved me hours of screening time and helped me find candidates who truly fit our culture.”",
    },
    {
      initials: 'PS',
      name: 'Priya Sharma',
      title: 'MERN Developer',
      avatarColor: '#4CAF50',
      quote: "“I uploaded my 60-second video profile and within 3 days got shortlisted by 4 companies. The swipe-based matching made job hunting stress-free and super quick.”",
    },
    {
      initials: 'AK',
      name: 'Amit Kumar',
      title: 'Govt Exam Aspirant',
      avatarColor: '#9C27B0',
      quote: "“I used to miss deadlines for notifications, but now JobVibes sends me personalized alerts based on my category and age. It's like having a personal assistant for my exam prep.”",
    },
  ];

  const TestimonialCard = ({ initials, name, title, avatarColor, quote }) => (
    <div className={styles.testimonialCard}>
      <div className={styles.cardHeader}>
        <div className={styles.avatar} style={{ backgroundColor: avatarColor }}>
          {initials}
        </div>
        <div className={styles.userInfo}>
          <h3 className={styles.userName}>{name}</h3>
          <p className={styles.userTitle}>{title}</p>
        </div>
      </div>
      <p className={styles.userQuote}>{quote}</p>
      <div className={styles.starRating}>
        <FaStar /><FaStar /><FaStar /><FaStar /><FaStar /><FaStar /><FaStarHalfAlt />
      </div>
    </div>
  );

  return (
    <div className={styles.testimonialsSection}>
      <Typography
        variant="h3"
        component="h2"
        sx={{
          fontSize: { xs: '30px', md: '45px' }, 
          fontFamily: "Dancing Script, cursive",
          fontWeight: 900,
          marginBottom: '5px',
        }}
      >
        Success Stories from Our Users!!
      </Typography>  
      <p className={styles.sectionSubtitle}>
        Real experiences from job seekers, recruiters, and government exam aspirants
      </p>

      <div className={styles.testimonialsGrid}>
        {testimonials.map((testimonial, index) => (
          <TestimonialCard key={index} {...testimonial} />
        ))}
      </div>
    </div>
  );
};

export default TestimonialsSection;
