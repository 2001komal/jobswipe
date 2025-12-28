import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/autoplay'; 
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

import styles from './TeamCarousel.module.css';

// Sample data for the team members
const teamMembers = [
  { 
    id: 1, 
    role: "Web Designer", 
    description: "Crafting beautiful and functional websites.", 
    imageUrl: "https://static.vecteezy.com/system/resources/thumbnails/053/630/747/small/a-beautiful-young-woman-in-a-business-suit-photo.jpeg" 
  },
  { 
    id: 2, 
    role: "Marketing Head", 
    description: "Developing strategies to grow your business.", 
    imageUrl: "https://media.istockphoto.com/id/1413766112/photo/successful-mature-businessman-looking-at-camera-with-confidence.jpg?s=612x612&w=0&k=20&c=NJSugBzNuZqb7DJ8ZgLfYKb3qPr2EJMvKZ21Sj5Sfq4=" 
  },
  { 
    id: 3, 
    role: "AI Specialist", 
    description: "Developing smart solutions using AI/ML technologies.", 
    imageUrl: "https://www.shutterstock.com/image-photo/confident-beautiful-mature-business-woman-260nw-1840617505.jpg" // Replace with actual image
  },
  { 
    id: 4, 
    role: "Backend Engineer", 
    description: "Building scalable and robust server infrastructure.", 
    imageUrl: "https://media.istockphoto.com/id/1354026331/photo/portrait-of-confident-senior-businessman.jpg?s=612x612&w=0&k=20&c=6W9y-2Ozc99ciU--fW_qq6NAqDbvvQVOQRxfN9O_TKg=" // Replace with actual image
  },
  { 
    id: 5, 
    role: "Product Manager", 
    description: "Defining and delivering the product roadmap.", 
    imageUrl: "https://images.stockcake.com/public/5/5/a/55aa0081-3d0d-495b-b649-4838f12aedd3_large/professional-young-man-stockcake.jpg" 
  },
];


const TeamCarousel = () => {
  return (
    <section className={styles.teamSection}>
      <h2 className={styles.mainTitle}>Our Team</h2>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1} // Default: 1 slide per view
        centeredSlides={true} // Center the active slide
        loop={true} // Infinite loop
        autoplay={{
          delay: 3000, // Slide changes every 3 seconds
          disableOnInteraction: false, // Keep autoplaying even after user interaction
        }}
        navigation={true} // Enable default arrows
        pagination={{ clickable: true }} // Enable clickable dots

        // Responsive Breakpoints: Adjust slides per view based on screen width
        breakpoints={{
          640: {
            slidesPerView: 2,
            spaceBetween: 20,
            centeredSlides: false,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 40,
            centeredSlides: false,
          },
          1280: {
            slidesPerView: 4,
            spaceBetween: 50,
            centeredSlides: false,
          },
        }}
        className={styles.teamSwiper}
      >
        {teamMembers.map((member) => (
          <SwiperSlide key={member.id} className={styles.teamSlide}>
            <div className={styles.card}>
              <div className={styles.circleContainer}>
                {/* Team member image */}
                <img src={member.imageUrl} alt={member.role} className={styles.memberImage} />
              </div>
              <h3 className={styles.roleTitle}>{member.role}</h3>
              <p className={styles.roleDescription}>{member.description}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default TeamCarousel;