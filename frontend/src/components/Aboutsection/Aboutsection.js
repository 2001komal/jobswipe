import React from 'react';
import { motion } from 'framer-motion';
import styles from './Aboutsection.module.css';

const Aboutsection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.3 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  const sections = [
    {
      title: 'Impact & Alignment',
      points: [
        { bold: 'Government Job Transparency:', text: 'Democratizing access to government job information creates a more level playing field for all aspirants regardless of their network or resources.' },
        { bold: 'Youth Empowerment:', text: 'Our platform gives young talent in Rajasthan visibility and opportunities previously unavailable, especially for those from tier-2 and tier-3 cities.' },
        { bold: 'Digital Rajasthan Vision 2047:', text: 'JobVibe directly supports the state’s digital transformation goals by bringing cutting-edge AI and mobile technology to the employment sector.' },
      ],
      imageSrc: 'https://plus.unsplash.com/premium_photo-1661589844230-a5bbdacf02c8?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aGFwcHklMjBwZW9wbGUlMjBhdCUyMHdvcmt8ZW58MHx8MHx8fDA%3D&fm=jpg&q=60&w=3000', // Image 1 (Smiley faces)
      textFirst: true,
    },
    {
      title: 'Competitive Landscape',
      points: [
        { bold: 'Traditional Platforms (Naukri / LinkedIn):', text: 'Resume-heavy, text-based, slow matching, no video integration' },
        { bold: 'Social Video (Instagram / TikTok):', text: 'High engagement, but no job-specific utility or structured hiring process' },
        { bold: 'JobVibes Advantage:', text: 'First video-first job platform with integrated government job updates and AI-powered matching' },
      ],
      imageSrc: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Image 2 (High-five)
      textFirst: false,
    },
  ];

  const renderSectionContent = (section) => (
    <>
      <div className={styles.textColumn}>
        <motion.div variants={itemVariants}>
          <h2 className={styles.subTitle}>{section.title}</h2>
          {section.points.map((point, idx) => (
            <p key={idx} className={styles.paragraph}>
              <strong className={styles.strongText}>{point.bold}</strong> {point.text}
            </p>
          ))}
        </motion.div>
      </div>
      <motion.div className={styles.imageColumn} variants={imageVariants}>
        <img
          src={section.imageSrc}
          alt={section.title}
          className={styles.aboutImage}
        />
      </motion.div>
    </>
  );

  return (
    <motion.section
      className={styles.aboutUsContainer}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.h1 className={styles.mainTitle} variants={itemVariants}>
        About Us
      </motion.h1>
  
      <div className={styles.contentWrapper}>
        {renderSectionContent(sections[0])}
      </div>
      <hr className={styles.sectionSeparator} />

      <div className={`${styles.contentWrapper} ${styles.reverseOrder}`}>
        {renderSectionContent(sections[1])}
      </div>

    </motion.section>
  );
};

export default Aboutsection;