import React from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box
} from "@mui/material";

// Temporary static data (API se baad me aayega)
const blogs = [
  {
    id: 1,
    title: "How to Ace Your Job Interview",
    author: "John Doe",
    date: "2024-01-15",
    content: "Learn the best practices for preparing and succeeding in job interviews...",
    image: "https://via.placeholder.com/400x200?text=Interview+Tips"
  },
  {
    id: 2,
    title: "Navigating Career Transitions",
    author: "Jane Smith",
    date: "2024-01-10",
    content: "Tips on how to successfully transition between different career paths...",
    image: "https://via.placeholder.com/400x200?text=Career+Transition"
  }
];

const BlogList = () => {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: 3,
        p: 3,
        backgroundColor: "#fffcef",
        minHeight: "100vh"
      }}
    >
      {blogs.map((blog) => (
        <Card
          key={blog.id}
          sx={{
            borderRadius: 3,
            boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
            transition: "0.3s",
            "&:hover": {
              transform: "translateY(-6px)",
              boxShadow: "0 20px 40px rgba(0,0,0,0.15)"
            }
          }}
        >
          <CardMedia
            component="img"
            height="200"
            image={blog.image}
            alt={blog.title}
          />

          <CardContent>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, color: "#800020" }}
            >
              {blog.title}
            </Typography>

            <Typography sx={{ fontSize: 14, color: "#6b7280", mt: 0.5 }}>
              By {blog.author} • {blog.date}
            </Typography>

            <Typography sx={{ mt: 1, color: "#374151" }}>
              {blog.content}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
};

export default BlogList;
