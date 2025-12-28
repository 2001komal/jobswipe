import React, { useEffect, useRef } from "react";
import styles from "./ProblemsSection.module.css";

const ProblemsSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.animateCard);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    const cards = sectionRef.current.querySelectorAll(`.${styles.problemCard}`);
    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  const problems = [
    {
      iconClass: "fa fa-user-tie",
      title: "Employer Pain",
      description:
        "Companies waste countless hours filtering through resumes, often interviewing unsuitable candidates due to paper profiles that hide true fit.",
    },
    {
      iconClass: "fa fa-user-tag",
      title: "Job Seeker Struggle",
      description:
        "Candidates endure lengthy application processes with minimal visibility and feedback on their status.",
    },
    {
      iconClass: "fa fa-building",
      title: "Government Job Chaos",
      description:
        "Millions of government job aspirants miss critical updates, leading to lost opportunities and unnecessary stress.",
    },
    {
      iconClass: "fa fa-hand-fist",
      title: "Bias & Mismatch",
      description:
        "Racial, gender, and personal biases in traditional interviews often lead to the best candidate being overlooked.",
    },
    {
      iconClass: "fa fa-cog",
      title: "Skills & Cultural Mismatch",
      description:
        "Hiring based on degrees and resumes, not actual skills or cultural fit, results in high employee turnover and low productivity.",
    },
  ];

  return (
    <div className={styles.problemsSection} ref={sectionRef}>
      <h2 className={styles.sectionMainTitle}>
        The Problem with Traditional Hiring
      </h2>
      <p className={styles.sectionSubtitle}>
        Challenges Faced by Employers, Job Seekers, and Institutions
      </p>

      <div className={styles.problemsGrid}>
        {problems.map((problem, index) => (
          <div key={index} className={styles.problemCard}>
            <div className={styles.cardIconContainer}>
              <i className={problem.iconClass}></i>
            </div>
            <h3 className={styles.cardTitle}>{problem.title}</h3>
            <p className={styles.cardDescription}>{problem.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProblemsSection;
