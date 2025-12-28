import React from "react";
import {
  Container,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Button,
  Box,
} from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";

const blogPosts = [
  {
    id: 1,
    title: "Crack Your First Interview",
    summary:
      "Master proven strategies to ace interviews, handle tricky questions, and make a lasting impression.",
    image:
      "https://conquestrg.com.au/assets/public/articles/HighEarners2023.jpg",
  },
  {
    id: 2,
    title: "Highest Paying Careers in India",
    summary:
      "Explore the fastest-growing industries and the roles offering top salary packages in India 2025.",
    image:
      "https://cdn-wordpress-info.futurelearn.com/wp-content/uploads/Untitled-design-2025-02-20T095103.672.png",
  },
  {
    id: 3,
    title: "Remote Work Opportunities 2025",
    summary:
      "Discover companies hiring globally for remote positions and how to stand out in virtual hiring.",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    title: "Skills You Need To Learn",
    summary:
      "Upskill yourself with trending tech and soft skills to stay competitive in the modern job market.",
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    title: "Advanced React Hooks",
    summary:
      "A detailed guide on custom hooks, useMemo, and useCallback to boost React app performance.",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
  },
];

const BlogCarousel = () => {
  return (
    <Box sx={{ py: 10, backgroundColor: "#fffcef", color: "black" }}>
      <Container>

        {/* --- Section Title --- */}
        <Typography
          variant="h4"
          align="center"
          sx={{
            mb: 6,
            fontWeight: 700,
            letterSpacing: "0.5px",
            position: "relative",
            display: "inline-block",
            color: "black",
            "&::after": {
              content: '""',
              display: "block",
              width: "60px",
              height: "4px",
              borderRadius: "2px",
              backgroundColor: "#800020",  /* UPDATED */
              margin: "8px auto 0",
            },
          }}
        >
          Latest Blogs
        </Typography>

        {/* --- Swiper --- */}
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          centeredSlides
          loop
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
       
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 25, centeredSlides: false },
            1024: { slidesPerView: 3, spaceBetween: 35, centeredSlides: false },
            1280: { slidesPerView: 4, spaceBetween: 45, centeredSlides: false },
          }}
        >
          {blogPosts.map((post) => (
            <SwiperSlide key={post.id}>
              <Card
                sx={{
                  bgcolor: "#fffcef",              /* UPDATED */
                  color: "black",                  /* UPDATED */
                  borderRadius: "20px",
                  height: "370px",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  border: "1px solid #80002040",
                  transition: "transform 0.35s ease, box-shadow 0.35s ease",
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: "0px 4px 20px rgba(128,0,32,0.3)",  /* UPDATED */
                  },
                }}
              >
                <CardMedia
                  component="img"
                  height="160"
                  image={post.image}
                  alt={post.title}
                  sx={{
                    objectFit: "cover",
                    filter: "brightness(0.9)",
                  }}
                />

                <CardContent sx={{ flex: "1 1 auto" }}>
                  <Typography
                    variant="h6"
                    sx={{
                      mb: 1,
                      fontWeight: 600,
                      color: "#800020",           /* UPDATED */
                      fontSize: "1.05rem",
                    }}
                  >
                    {post.title}
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{
                      mb: 2,
                      color: "black",            /* UPDATED */
                      lineHeight: 1.5,
                      fontSize: "0.92rem",
                    }}
                  >
                    {post.summary}
                  </Typography>

                  <Button
                    variant="contained"
                    size="small"
                    sx={{
                      backgroundColor: "#800020",  /* UPDATED */
                      color: "white",
                      fontWeight: 600,
                      borderRadius: "10px",
                      textTransform: "none",
                      px: 2,
                      "&:hover": {
                        backgroundColor: "#660018", /* Darker Hover */
                      },
                    }}
                  >
                    Read More →
                  </Button>
                </CardContent>
              </Card>
            </SwiperSlide>
          ))}
        </Swiper>
        
      </Container>
    </Box>
  );
};

export default BlogCarousel;
