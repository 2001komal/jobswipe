import React from "react";
import { useNavigate } from "react-router-dom";
import bgImage from "../../assets/background2.jpg"; 

import {
  Box,
  Typography,
  Button,
  Grid,
  TextField,
  InputAdornment,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import LocationOnIcon from "@mui/icons-material/LocationOn";

import ProblemsSection from "../ProblemsSection/ProblemsSection";
import HiringProcessSection from "../HiringProcessSection/HiringProcessSection";
import MobileAppCtaSection from "../MobileAppCtaSection/MobileAppCtaSection";
import TestimonialsSection from "../TestimonialsSection/TestimonialsSection";
import Footer from "../Footer/Footer";
import FeaturesSection from "../FeaturesSection/FeaturesSection";

let JobVibesLanding;

JobVibesLanding = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        fontFamily: "'Poppins', sans-serif",
        overflowX: "hidden",
        width: "100vw",
        minHeight: "100vh",
        margin: 0,
        padding: 0,
      }}
    >
      {/* ---- HERO SECTION ---- */}
      <Box
        sx={{
          position: "relative",
          minHeight: "100vh",
          color: "#121111ff",
          display: "flex",
          flexDirection: "column",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundImage: `url(${bgImage})`,
            backgroundSize: "cover",
            zIndex: -1,
          },
        }}
      >
        {/* ---- Navbar ---- */}
        <Box
          component="nav"
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            px: { xs: 2, md: 6 },
            py: 2,
            position: "relative",
            zIndex: 2,
            backdropFilter: "blur(8px)",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
            flexWrap: "wrap",
          }}
        >
          <Box
            onClick={() => navigate("/dashboard")}
            sx={{
              cursor: "pointer",
              "&:hover": { transform: "scale(1.05)" },
              transition: "transform 0.3s ease",
            }}
          >
            <Typography
              variant="h4"
              sx={{ fontWeight: 800, letterSpacing: 1, display: "inline-flex" }}
            >
              <Box component="span" sx={{ color: "#800020" }}>
                Job
              </Box>
              <Box component="span" sx={{ color: "#151010ff" }}>
                Vibes
              </Box>
            </Typography>
          </Box>

          <Box
            component="ul"
            sx={{
              listStyle: "none",
              display: "flex",
              gap: { xs: 2, md: 3 },
              alignItems: "center",
              mt: { xs: 1, md: 0 },
              p: 0,
            }}
          >
            <Typography
              component="li"
              sx={{
                fontSize: 16,
                fontWeight: 500,
                cursor: "pointer",
                "&:hover": { color: "#800020", transform: "translateY(-2px)" },
                transition: "0.3s",
              }}
              onClick={() => navigate("/about")}
            >
              About Us
            </Typography>

            <Typography
              component="li"
              sx={{
                fontSize: 16,
                fontWeight: 500,
                cursor: "pointer",
                "&:hover": { color: "#800020", transform: "translateY(-2px)" },
              }}
              onClick={() => navigate("/jobs")}
            >
              Jobs ↓
            </Typography>

            <Typography
              component="li"
              sx={{
                fontSize: 16,
                fontWeight: 500,
                cursor: "pointer",
                "&:hover": { color: "#800020", transform: "translateY(-2px)" },
              }}
              onClick={() => navigate("/blogs")}
            >
              Blogs
            </Typography>

            <Button
              variant="contained"
              onClick={() => navigate("/")}
              sx={{
                background: "linear-gradient(90deg, #800020, #b03060)",
                color: "#0c0b0bff",
                fontWeight: 600,
                px: 3,
                py: 1,
                borderRadius: "25px",
                boxShadow: "0 4px 10px rgba(128,0,32,0.3)",
                textTransform: "none",
                fontSize: 16,
                "&:hover": {
                  transform: "scale(1.05)",
                  boxShadow: "0 6px 18px rgba(128,0,32,0.5)",
                },
                transition: "all 0.3s ease",
              }}
            >
              LOGIN
            </Button>
          </Box>
        </Box>

        {/* ---- Hero Content ---- */}
        <Box
          sx={{
            flexGrow: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            px: 3,
            animation: "fadeInUp 1.5s ease",
          }}
        >
          <Typography
            sx={{
              fontFamily: "'Cermentis', serif",
              fontStyle: "italic",
              fontSize: 20,
              color: "#0e0d0dff",
              mb: -3,
            }}
          >
            "Redefining the Way You Get Hired...!!"
          </Typography>

          <Typography
            variant="h2"
            sx={{
              fontFamily: "'Cermentis', serif",
              fontStyle: "italic",
              fontWeight: 800,
              lineHeight: 1.2,
              mt: 4,
              mb: 5,
              background: "linear-gradient(90deg, #800040, #800020)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              maxWidth: 800,
              fontSize: { xs: "2.2rem", md: "3.5rem" },
            }}
          >
            Level up your career with the right vibe!!!!
          </Typography>

          {/* ---- Search Bar ---- */}
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              backgroundColor: "rgba(255,255,255,0.12)",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: 2,
              p: 1,
              width: { xs: "95%", md: "90%" },
              maxWidth: 950,
              backdropFilter: "blur(10px)",
              boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
              gap: { xs: 2, md: 1 },
            }}
          >
            <Grid container spacing={1} flexGrow={1}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  variant="standard"
                  placeholder="Job Title, Keyword, or Company"
                  InputProps={{
                    disableUnderline: true,
                    sx: {
                      color: "#140404ff",
                      px: 2,
                      py: 1.5,
                      fontSize: 16,
                    },
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon sx={{ color: "#800020" }} />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  variant="standard"
                  placeholder="City or Country (e.g., Jaipur, India)"
                  InputProps={{
                    disableUnderline: true,
                    sx: {
                      color: "#0a0909ff",
                      px: 2,
                      py: 1.5,
                      fontSize: 16,
                    },
                    startAdornment: (
                      <InputAdornment position="start">
                        <LocationOnIcon sx={{ color: "#800020" }} />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
            </Grid>
<Button
  variant="contained"
  sx={{
    background: "linear-gradient(90deg, #800020, #b03060)",
    color: "#0f0d0dff",
    fontWeight: "bold",
    px: 3,
    py: 1.5,
    fontSize: 18,
    borderRadius: 2,
    "&:hover": {
      transform: "translateY(-3px)",
      boxShadow: "0 6px 20px rgba(128,0,32,0.3)",
    },
    transition: "all 0.3s ease",
    width: { xs: "100%", md: "auto" },
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  }}
>
  <SearchIcon sx={{ fontSize: 28 }} />
</Button>

          </Box>
        </Box>
      </Box>

      {/* ---- Other Sections ---- */}
      <ProblemsSection />
      <HiringProcessSection />
      <MobileAppCtaSection />
      <FeaturesSection />
      <TestimonialsSection />
      <Footer />
    </Box>
  );
};

export default JobVibesLanding;
