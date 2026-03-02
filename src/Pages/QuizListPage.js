// QuizList.jsx

import React from "react";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  CardActions,
  Container,
  Box,
  Divider,
  Stack,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import quizzes from "../data/quizzesData";
import { keyframes } from "@mui/system";

// New Icons
import SchoolIcon from "@mui/icons-material/School";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import SpeedIcon from "@mui/icons-material/Speed";

// Fade-in animation
const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

// QuizCard component remains the same
function QuizCard({
  title,
  description,
  questionCount,
  duration,
  level,
  onStart,
}) {
  return (
    <Card
      sx={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        borderRadius: 3,
        boxShadow: 5,
        transition: "all 0.3s ease",
        backgroundColor: "background.paper",
        width: "240px",
        "&:hover": { transform: "translateY(-6px)", boxShadow: 10 },
        minHeight: 320,
      }}
    >
      <CardContent
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <Box>
          <Typography
            variant="h6"
            fontWeight="bold"
            color="primary"
            gutterBottom
            sx={{
              minHeight: 56,
              overflow: "hidden",
              textOverflow: "ellipsis",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
            }}
          >
            {title}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mb: 2,
              minHeight: 40,
              overflow: "hidden",
              textOverflow: "ellipsis",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
            }}
          >
            {description}
          </Typography>
        </Box>

        <Box>
          <Typography variant="body2" color="text.secondary">
            🧩 <strong>{questionCount}</strong> Questions | ⏱{" "}
            <strong>{duration}</strong> mins
          </Typography>
          <Typography sx={{ mt: 0.5 }} variant="body2" color="primary">
            ⭐ Difficulty: {level}
          </Typography>
        </Box>
      </CardContent>

      <CardActions sx={{ justifyContent: "center", pb: 2 }}>
        <Button
          variant="contained"
          onClick={onStart}
          sx={{
            borderRadius: 2,
            textTransform: "none",
            px: 4,
            fontWeight: "bold",
          }}
        >
          Start Quiz
        </Button>
      </CardActions>
    </Card>
  );
}

export default function QuizList() {
  const navigate = useNavigate();

  const items = Object.values(quizzes).map((q) => ({
    id: q.id,
    title: q.title,
    description: q.description,
    questionCount: q.questions.length,
    duration: Math.max(5, q.questions.length * 1),
    level: "Medium",
  }));

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      {/* ✅ New Hero Section with Border */}
      <Box
        sx={{
          textAlign: "center",
          color: "text.primary", // Changed for better contrast
          borderRadius: 3,
          mb: 6,
          p: { xs: 3, md: 6 },
          border: "3px solid",
          borderColor: "divider",
        }}
      >
        <Typography
          component="h1"
          variant="h2"
          fontWeight="900"
          gutterBottom
          sx={{
            animation: `${fadeIn} 1s ease-out`,
            fontSize: { xs: "2.5rem", sm: "3.5rem", md: "4.5rem" },
            color: "primary.main",
          }}
        >
          Unleash Your Knowledge
        </Typography>
        <Typography
          variant="h6"
          sx={{
            my: 3,
            color: "text.secondary",
            animation: `${fadeIn} 1.2s ease-out`,
            maxWidth: "800px",
            mx: "auto",
            fontSize: { xs: "1rem", md: "1.25rem" },
          }}
        >
          Challenge yourself with our diverse collection of quizzes. Get instant
          results, track your progress, and master new topics today.
        </Typography>
        <Button
          variant="contained"
          color="primary"
          size="large"
          sx={{
            animation: `${fadeIn} 1.4s ease-out`,
            py: 1.5,
            px: 6,
            fontSize: "1.1rem",
            fontWeight: "bold",
            borderRadius: 50,
            boxShadow: "0 4px 15px 0 rgba(0, 123, 255, 0.25)",
            transition: "transform 0.2s ease, box-shadow 0.2s ease",
            "&:hover": {
              transform: "translateY(-3px)",
              boxShadow: "0 6px 20px 0 rgba(0, 123, 255, 0.35)",
            },
          }}
          onClick={() => {
            document
              .getElementById("quizzes-title")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          Start the Challenge
        </Button>

        <Stack
          direction="row"
          spacing={{ xs: 2, sm: 4, md: 6 }}
          justifyContent="center"
          sx={{
            mt: 6,
            animation: `${fadeIn} 1.6s ease-out`,
            color: "text.secondary",
          }}
        >
          <Box sx={{ textAlign: "center" }}>
            <WorkspacePremiumIcon
              sx={{ fontSize: 40, color: "primary.main" }}
            />
            <Typography variant="body1" fontWeight="medium">
              Specialized Topics
            </Typography>
          </Box>
          <Box sx={{ textAlign: "center" }}>
            <SpeedIcon sx={{ fontSize: 40, color: "primary.main" }} />
            <Typography variant="body1" fontWeight="medium">
              Instant Results
            </Typography>
          </Box>
          <Box sx={{ textAlign: "center" }}>
            <SchoolIcon sx={{ fontSize: 40, color: "primary.main" }} />
            <Typography variant="body1" fontWeight="medium">
              Learn & Improve
            </Typography>
          </Box>
        </Stack>
      </Box>

      {/* Title */}
      <Typography
        id="quizzes-title"
        variant="h4"
        align="center"
        fontWeight="bold"
        sx={{ color: "primary.main" }}
      >
        Available Quizzes
      </Typography>

      <Divider
        sx={{
          width: 280,
          mx: "auto",
          my: 2,
          borderBottomWidth: 3,
          borderColor: "primary.main",
        }}
      />

      {/* Grid */}
      <Grid
        container
        spacing={{ xs: 2, sm: 3, md: 4 }}
        justifyContent="center"
        alignItems="stretch"
      >
        {items.map((q) => (
          <Grid
            item
            key={q.id}
            xs={12}
            sm={6}
            md={4}
            lg={3}
            sx={{ display: "flex" }}
          >
            <QuizCard {...q} onStart={() => navigate(`/take-quiz/${q.id}`)} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
