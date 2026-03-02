import React, { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  Card,
  CardContent,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    userName: "",
    email: "",
    password: "",
    role: "STUDENT",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (
      !formData.fullName ||
      !formData.userName ||
      !formData.email ||
      !formData.password
    ) {
      setError("All fields are required.");
      return;
    }

    // ✅ خزن بيانات المستخدم المسجلة
    localStorage.setItem("registeredUser", JSON.stringify(formData));

    setSuccess("✅ Account created successfully! Redirecting to Login...");
    setFormData({
      fullName: "",
      userName: "",
      email: "",
      password: "",
      role: "STUDENT",
    });

    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Card sx={{ boxShadow: 6, borderRadius: 3 }}>
        <CardContent>
          <Typography
            variant="h4"
            gutterBottom
            align="center"
            fontWeight="bold"
            color="primary"
          >
            Create Account
          </Typography>

          {error && <Alert severity="error">{error}</Alert>}
          {success && <Alert severity="success">{success}</Alert>}

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              label="Full Name"
              name="fullName"
              fullWidth
              margin="normal"
              value={formData.fullName}
              onChange={handleChange}
            />
            <TextField
              label="Username"
              name="userName"
              fullWidth
              margin="normal"
              value={formData.userName}
              onChange={handleChange}
            />
            <TextField
              label="Email"
              name="email"
              type="email"
              fullWidth
              margin="normal"
              value={formData.email}
              onChange={handleChange}
            />
            <TextField
              label="Password"
              name="password"
              type="password"
              fullWidth
              margin="normal"
              value={formData.password}
              onChange={handleChange}
            />

            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              sx={{ mt: 3, py: 1.5, borderRadius: 2 }}
            >
              Register
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
}
