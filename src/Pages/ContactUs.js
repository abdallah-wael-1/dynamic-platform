// ContactUs.jsx
import React from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Paper,
  IconButton,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { motion } from "framer-motion";
import {
  Facebook,
  Twitter,
  Instagram,
  LinkedIn,
  Email,
} from "@mui/icons-material";

export default function ContactUs() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        py: 8,
        px: 2,
      }}
    >
      <Container maxWidth="md">
        <Paper
          elevation={6}
          component={motion.div}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          sx={{
            borderRadius: 4,
            p: { xs: 4, md: 6 },
            backdropFilter: "blur(12px)",
            backgroundColor: isDark
              ? "rgba(20, 20, 20, 0.75)"
              : "rgba(255, 255, 255, 0.9)",
            boxShadow: isDark
              ? "0 0 30px rgba(0,0,0,0.5)"
              : "0 0 25px rgba(0,0,0,0.1)",
          }}
        >
          <Typography
            variant="h3"
            textAlign="center"
            fontWeight="bold"
            gutterBottom
            sx={{
              color: "#1976d2",
              mb: 2,
            }}
          >
            Contact Us
          </Typography>

          <Typography
            variant="h6"
            textAlign="center"
            sx={{
              color: isDark ? "grey.300" : "black",
              mb: 5,
              maxWidth: "600px",
              mx: "auto",
            }}
          >
            Have any questions, ideas, or feedback? Just drop us a message —
            we’d love to hear from you!
          </Typography>

          {/* فورم التواصل */}
          <Box
            component="form"
            noValidate
            autoComplete="off"
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 3,
            }}
          >
            <TextField
              label="Full Name"
              variant="outlined"
              fullWidth
              InputLabelProps={{
                style: { color: isDark ? "#fff" : "#000" },
              }}
              InputProps={{
                style: { color: isDark ? "#fff" : "#000" },
              }}
            />
            <TextField
              label="Email Address"
              variant="outlined"
              fullWidth
              InputLabelProps={{
                style: { color: isDark ? "#fff" : "#000" },
              }}
              InputProps={{
                style: { color: isDark ? "#fff" : "#000" },
              }}
            />
            <TextField
              label="Your Message"
              variant="outlined"
              multiline
              rows={5}
              fullWidth
              InputLabelProps={{
                style: { color: isDark ? "#fff" : "#000" },
              }}
              InputProps={{
                style: { color: isDark ? "#fff" : "#000" },
              }}
            />

            <Button
              variant="contained"
              size="large"
              sx={{
                mt: 2,
                py: 1.3,
                fontSize: "1rem",
                fontWeight: "bold",
                borderRadius: 3,
                background: isDark
                  ? "linear-gradient(135deg, #1565c0, #42a5f5)"
                  : "linear-gradient(135deg, #1976d2, #64b5f6)",
                "&:hover": {
                  transform: "scale(1.03)",
                  boxShadow: "0 0 15px rgba(0,0,0,0.3)",
                  transition: "0.3s",
                },
              }}
            >
              Send Message
            </Button>
          </Box>

          {/* سوشيال ميديا */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              gap: 3,
              mt: 5,
            }}
          >
            {[
              { icon: <Facebook />, link: "https://facebook.com" },
              { icon: <Twitter />, link: "https://twitter.com" },
              { icon: <Instagram />, link: "https://instagram.com" },
              { icon: <LinkedIn />, link: "https://linkedin.com" },
              { icon: <Email />, link: "mailto:support@physics-platform.com" },
            ].map((item, idx) => (
              <IconButton
                key={idx}
                href={item.link}
                target="_blank"
                sx={{
                  color: theme.palette.mode === "dark" ? "#fff" : "#000",
                  backgroundColor:
                    theme.palette.mode === "dark" ? "#1565c0" : "#e3f2fd",
                  fontSize: 28,
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  boxShadow: 3,
                  transition: "0.3s",
                  "&:hover": {
                    color: "#fff",
                    backgroundColor: theme.palette.primary.main,
                    transform: "scale(1.3)",
                  },
                }}
              >
                {item.icon}
              </IconButton>
            ))}
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
