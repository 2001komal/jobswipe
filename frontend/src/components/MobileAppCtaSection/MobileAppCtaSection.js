import React, { useState, useEffect } from "react";
import { Box, Typography, Button, Link, useTheme } from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";

const appScreens = [
  {
    image: "https://image.cnbcfm.com/api/v1/image/107307587-1695837909104-gettyimages-1446934118-istock_2022_10_17-ja1-107.jpeg?v=1695911256",
    caption: "Govt Job Updates Made Simple",
    icon: "🌐",
  },
  {
    image: "https://bespokehr.com.au/wp-content/uploads/2024/10/2024-Wordpress-Blog-Banner-3.png",
    caption: '"Find Your Vibe!!"',
    icon: "⭐",
  },
  {
    image: "https://media.istockphoto.com/id/1355302969/photo/happy-african-american-employee-talking-on-video-conference-call.jpg?s=612x612&w=0&k=20&c=xgdW23NNI85wR64YjnX6Vm2yz8MrKETcOKXBsHQG3ZI=",
    caption: "Video Interviews Made Easy",
    icon: "🎥",
  },
  {
    image: "https://i.pinimg.com/736x/43/f9/17/43f917a9f6c982325e90737f3f95c4aa.jpg",
    caption: "Your Next Big Move Starts Here",
    icon: "⬆️",
  },
];

const MobileAppCtaSection = () => {
  const [currentScreenIndex, setCurrentScreenIndex] = useState(0);
  const theme = useTheme();

  useEffect(() => {
    if (appScreens.length > 1) {
      const intervalId = setInterval(() => {
        setCurrentScreenIndex((prev) => (prev + 1) % appScreens.length);
      }, 3000);
      return () => clearInterval(intervalId);
    }
  }, []);

  const currentScreen = appScreens[currentScreenIndex];

  return (
    <Box
      component="section"
      sx={{
        backgroundColor: "#FFFCEF", // Ivory Cream background
        py: 10,
        px: { xs: 3, md: 6 },
        fontFamily: "Arial, sans-serif",
        display: "flex",
        justifyContent: "center",
        minHeight: "80vh",
      }}
    >
      <Box
        sx={{
          display: "flex",
          gap: { xs: 5, md: 10 },
          maxWidth: 1300,
          width: "100%",
          flexDirection: { xs: "column", md: "row" },
          alignItems: "center",
        }}
      >
        {/* --- Mobile Mockup (Left) --- */}
        <Box
          sx={{
            flex: { xs: "0 0 auto", md: "0 0 40%" },
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Box
            sx={{
              position: "relative",
              width: 320,
              height: 640,
              borderRadius: 5,
              padding: 2,
              backgroundColor: "#222",
              boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
            }}
          >
            <Box
              sx={{
                position: "absolute",
                top: 10,
                left: "50%",
                transform: "translateX(-50%)",
                width: 100,
                height: 8,
                borderRadius: 1,
                backgroundColor: "#333",
                zIndex: 10,
              }}
            />

            <Box
              sx={{
                width: "100%",
                height: "100%",
                borderRadius: 3,
                backgroundColor: "#FFFCEF", // ivory cream inner
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
                p: 2,
              }}
            >
              {/* Header */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  mt: 6,
                  mb: 2,
                }}
              >
                <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
                  <Box
                    sx={{
                      height: 5,
                      width: 30,
                      backgroundColor: "#800020", // maroon
                      borderRadius: 1,
                    }}
                  />
                  <Box
                    sx={{
                      height: 5,
                      width: 30,
                      backgroundColor: "#800020", // maroon
                      borderRadius: 1,
                    }}
                  />
                </Box>
                <Typography
                  variant="h5"
                  sx={{ fontWeight: "bold", mt: 3, mb: 1 }}
                >
                  <Box component="span" sx={{ color: "#800020" }}>
                    Job
                  </Box>
                  <Box component="span" sx={{ color: "#111" }}>
                    Vibes
                  </Box>
                </Typography>

                <Typography
                  variant="body2"
                  sx={{ color: "#666", mt: 1, mb: 3 }}
                >
                  Swipe &rarr; Match &rarr; Hired
                </Typography>
              </Box>

              {/* Dynamic Image */}
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentScreenIndex}
                  src={currentScreen.image}
                  alt={currentScreen.caption}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  style={{
                    width: "85%",
                    height: 200,
                    objectFit: "contain",
                    borderRadius: 8,
                    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                  }}
                />
              </AnimatePresence>

              {/* Caption */}
            <Typography
  sx={{
    fontWeight: "bold",
    fontSize: 14,
    textAlign: "center",
    pt: 1,
    pb: 1,
    color: "#0c0b0cff", 
  }}
>
  <span style={{ marginRight: 5 }}>{currentScreen.icon}</span>
  {currentScreen.caption}
</Typography>


              {/* Download Button */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                style={{ width: "100%" }}
              >
                <Button
                  variant="contained"
                  sx={{
                    width: "100%",
                    py: 1.5,
                    borderRadius: 2,
                    backgroundColor: "#800020",
                    color: "#fff",
                    fontWeight: "bold",
                    "&:hover": { backgroundColor: "#a0002d" },
                  }}
                >
                  DOWNLOAD
                </Button>
              </motion.div>
            </Box>
          </Box>
        </Box>

        {/* --- Text Content (Right) --- */}
        <Box
          sx={{
            flex: 1,
            color: "#111",
            textAlign: { xs: "center", md: "left" },
          }}
        >
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Typography
              variant="h3"
              sx={{
                fontWeight: 700,
                mb: 2,
                fontSize: { xs: 28, md: 36 },
                fontFamily: "cursive",
              }}
            >
              Where Job Hunting Meets Intelligence!!
            </Typography>

            <Typography
              variant="h5"
              sx={{
                fontStyle: "italic",
                fontWeight: 400,
                color: "#555",
                mb: 4,
                lineHeight: 1.4,
                fontSize: { xs: 20, md: 24 },
              }}
            >
              "Skip the Noise. Find the Right Job, Right Now!!!"
            </Typography>

            <Typography
              sx={{
                fontSize: 28,
                color: "#444",
                lineHeight: 1.6,
                mb: 4,
                fontFamily: "Dancing Script, cursive",
              }}
            >
              Founded by Poonam Modi, JobVibes is transforming how India
              discovers employment opportunities through an innovative
              video-first approach. Apply to 1 million+ jobs with 1 tap!
              JobVibes is a revolutionary new mobile app to enable you to find
              your next job.
            </Typography>

            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: { xs: "center", md: "flex-start" },
                gap: 1,
              }}
            >
              {[
                "Privacy",
                "Data Processing",
                "Terms of Use",
                "Webmasters",
                "Contact Us",
                "Post a Job",
              ].map((text, idx) => (
                <Link
                  href={`#${text.replace(/\s/g, "").toLowerCase()}`}
                  key={idx}
                  sx={{
                    color: "#800020", // maroon links
                    textDecoration: "none",
                    fontSize: 14,
                    "&:hover": { textDecoration: "underline" },
                  }}
                >
                  {text}
                </Link>
              ))}
            </Box>
          </motion.div>
        </Box>
      </Box>
    </Box>
  );
};

export default MobileAppCtaSection;
