import React from "react";
import {
  Container,
  Grid,
  Typography,
  Card,
  Box,
  Divider,
  useTheme,
} from "@mui/material";
import { motion } from "framer-motion";

export default function AboutUs() {
  const theme = useTheme(); // نستخدمه لمعرفة الوضع الحالي
  const textColor = theme.palette.mode === "dark" ? "#ffffff" : "#000000";

  const features = [
    {
      title: "🎓 Learn Anything",
      desc: "Our platform provides tutorials, courses, and interactive lessons on web development, programming, and design. Learn at your own pace with hands-on projects.",
    },
    {
      title: "⚡ Collaborate",
      desc: "Work with peers, share your projects, get feedback, and build real-world applications together.",
    },
    {
      title: "🚀 Innovate",
      desc: "Access cutting-edge tools and technologies to experiment and create amazing digital experiences.",
    },
    {
      title: "📊 Track Progress",
      desc: "Monitor your learning journey, track your progress, and celebrate your milestones as you grow.",
    },
  ];

  return (
    <Container
      sx={{
        py: 8,
        minHeight: "100vh",
        backgroundColor: theme.palette.background.default,
      }}
    >
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <Typography
          variant="h3"
          textAlign="center"
          fontWeight="bold"
          mb={3}
          sx={{ letterSpacing: 1.5, color: textColor }}
        >
          About <span style={{ color: "#1976d2" }}>Our Platform</span>
        </Typography>

        <Typography
          variant="h6"
          textAlign="center"
          maxWidth="750px"
          mx="auto"
          sx={{ opacity: 0.85, color: textColor }}
        >
          Welcome to our platform! We empower learners and creators by providing
          tools, resources, and a community to excel in programming, web
          development, and design.
        </Typography>
      </motion.div>

      <Divider sx={{ my: 6, backgroundColor: "rgba(0,0,0,0.1)" }} />

      {/* Features / Platform Info */}
      <Grid container spacing={4}>
        {features.map((feature, index) => (
          <Grid item xs={12} md={6} key={index}>
            <motion.div
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <Card
                sx={{
                  p: 3,
                  borderRadius: 3,
                  background:
                    theme.palette.mode === "dark"
                      ? "rgba(255,255,255,0.05)"
                      : "rgba(0,0,0,0.05)",
                  color: textColor,
                  mb: 3,
                  boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                }}
              >
                <Typography
                  variant="h5"
                  fontWeight="bold"
                  mb={1}
                  sx={{ color: textColor }}
                >
                  {feature.title}
                </Typography>
                <Typography sx={{ color: textColor }}>
                  {feature.desc}
                </Typography>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {/* Extra Info */}
      <Box mt={6}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <Typography
            variant="h4"
            fontWeight="bold"
            mb={2}
            textAlign="center"
            color="primary"
          >
            Why Choose Us?
          </Typography>
          <Typography
            textAlign="center"
            maxWidth="700px"
            mx="auto"
            sx={{
              position: "relative",
              p: 2.5,
              borderRadius: "14px",
              background:
                "linear-gradient(white, white) padding-box, linear-gradient(90deg, #1976d2, #42a5f5) border-box",
              border: "2px solid transparent",
              color: "black",
            }}
          >
            Our platform combines expert content, collaborative tools, and an
            intuitive interface to help you learn faster, create smarter, and
            stay ahead in your projects.
          </Typography>
        </motion.div>
      </Box>
    </Container>
  );
}
