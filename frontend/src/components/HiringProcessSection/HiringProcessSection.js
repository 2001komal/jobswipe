import React, { useState, useEffect, useRef } from 'react';
import styles from './HiringProcessSection.module.css';
import { Typography, Box } from "@mui/material";

// --- Custom Hook for Scroll Animation ---
const useScrollAnimation = (root = null, rootMargin = '0px', threshold = 0.1) => {
    const [isVisible, setIsVisible] = useState(false);
    const currentElement = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    if (currentElement.current) observer.unobserve(currentElement.current);
                }
            },
            { root, rootMargin, threshold }
        );

        const current = currentElement.current;
        if (current) observer.observe(current);

        return () => {
            if (current) observer.unobserve(current);
        };
    }, [root, rootMargin, threshold]);

    return [currentElement, isVisible];
};

// --- StepCard Component ---
const StepCard = ({ number, title, description }) => {
    const [elementRef, isVisible] = useScrollAnimation();

    return (
        <div 
            ref={elementRef}
            className={`${styles.stepCard} ${styles.animateOnScroll} ${isVisible ? styles.isVisible : ''}`}
        >
            <div className={styles.stepMarkerIcon}>
                <i className="fa fa-user-check"></i>
            </div>
            <div className={styles.stepContent}>
                <h4 className={styles.stepTitle}>
                    <span className={styles.stepNumber}>{number}.</span> {title}
                </h4>
                <p className={styles.stepDescription}>{description}</p>
            </div>
        </div>
    );
};

// --- VerifiedResumeCard Component ---
const VerifiedResumeCard = () => {
    const [elementRef, isVisible] = useScrollAnimation();

    return (
        <div 
            ref={elementRef}
            className={`${styles.verifiedResumeCard} ${styles.animateOnScroll} ${isVisible ? styles.isVisible : ''}`}
        >
            <h3 className={styles.verifiedTitle}>Your Verified Resume is Ready!</h3>
            <p className={styles.verifiedDescription}>
                Get a comprehensive, easy-to-understand report with a trust score and detailed findings.
            </p>
            <button className={styles.proceedBtn}>
                <i className="fa fa-check-circle"></i> All Clear. Proceed with Confidence!
            </button>
        </div>
    );
};

// --- Main Section Component ---
const HiringProcessSection = () => {
    const steps = [
        {
            number: 1,
            title: 'Video-First Profiles',
            description: 'Candidates create 30-60 second video resumes that showcase personality, communication skills, and enthusiasm—three aspects no paper resume can capture.',
        },
        {
            number: 2,
            title: 'Swipe-Based Matching',
            description: 'Employers post job intro videos or use our AI-generated avatars. Both sides swipe to match, creating instant connections based on genuine interest.',
        },
        {
            number: 3,
            title: 'Govt Job Updates',
            description: 'AI-powered avatar videos deliver personalized government job alerts based on user\'s age, qualifications and category 3 making complex notifications accessible.',
        },
        {
            number: 4,
            title: 'Skill Validation Tests',
            description: 'Candidates complete short AI-driven skill assessments that verify real abilities, ensuring employers hire based on proven talent rather than just resumes.',
        },
        {
            number: 5,
            title: 'Track Applications & Feedback', 
            description: 'Get real-time updates (Viewed, Shortlisted, Interview) on every application. JobVibes ensures you are never left guessing about your status.',
        },
    ];

    return (
        <div className={styles.hiringProcessSection}>
            <Typography 
                variant="h3" 
                component="h2" 
                sx={{ fontSize: { xs: '28px', md: '36px' }, fontWeight: 700, marginBottom: '5px' }}
            >
                <Box component="span" sx={{ color: '#111010' }}>Authenticity</Box>{' '}
                <Box component="span" sx={{ color: '#800020' }}>In Hiring Process</Box>
            </Typography>
        
            <p className={styles.sectionSubtitle}>
                Swipe &rarr; Match &rarr; Chat &rarr; Interview = **Faster, more authentic hiring**
            </p>

            <div className={styles.processContentGrid}>
                <div className={styles.processSteps}>
                    {steps.map((step) => <StepCard key={step.number} {...step} />)}
                </div>
                <div className={styles.verifiedCardContainer}>
                    <VerifiedResumeCard />
                </div>
            </div>
        </div>
    );
};

export default HiringProcessSection;
