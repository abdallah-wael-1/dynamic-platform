import * as React from "react";
import {
  Box,
  Button,
  Typography,
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Divider,
  CardActions,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { useTheme } from "@mui/material/styles";

export default function HomePage() {
  const theme = useTheme();

  return (
    <>
      <Container
        maxWidth="xl"
        sx={{
          backgroundColor: "background.default",
          minHeight: "100vh",
          py: 4,
        }}
      >
        {/* Hero Section */}
        <Box
          sx={{
            position: "relative",
            color: "white",
            py: 12,
            textAlign: "center",
            backgroundImage:
              "url('https://images.unsplash.com/photo-1536305030015-0c2d3c95d7d3?q=80&w=1600&auto=format&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            borderRadius: 3,
            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              inset: 0,
            }}
          />
          <Container sx={{ position: "relative", zIndex: 1 }}>
            <Typography
              variant="h3"
              fontWeight="bold"
              gutterBottom
              sx={{
                color: theme.palette.mode === "dark" ? "white" : "black",
                textAlign: "center",
              }}
            >
              Welcome to our Platform
            </Typography>
            <Typography
              variant="h6"
              gutterBottom
              textAlign="center"
              sx={{
                color: theme.palette.mode === "dark" ? "grey.300" : "grey.800",
              }}
            >
              Master concepts through lessons and interactive quizzes.
            </Typography>
            <Button
              component={RouterLink}
              to="/lessons"
              variant="contained"
              color="primary"
              size="large"
              sx={{ mt: 3, borderRadius: 3, px: 4 }}
            >
              Explore Lessons
            </Button>
          </Container>
        </Box>

        {/* Features Section */}
        <Container>
          <Typography
            variant="h4"
            align="center"
            fontWeight="bold"
            gutterBottom
          >
            Why Choose Our Platform?
          </Typography>
          <Divider
            sx={{
              width: "500px",
              mx: "auto",
              my: 3,
              borderBottomWidth: 3, 
              borderColor: "primary.main",
            }}
          />
          <Grid
            container
            spacing={4}
            justifyContent="center"
            alignItems="stretch"
          >
            {[
              {
                title: "Interactive Lessons",
                desc: "Understand physics concepts with engaging lessons.",
                img: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                link: "/lessons",
              },
              {
                title: "Challenging Quizzes",
                desc: "Test your knowledge with real-time quizzes.",
                img: "https://media.istockphoto.com/id/1220593853/photo/math-teacher-writing-formulas-on-a-blackboard.webp?s=1024x1024&w=is&k=20&c=eBrs91mdMg8XModxI2UaRbEeOMIt1PImtKBhFSQvXJM=",
                link: "/quizzes",
              },
              {
                title: "Track Your Progress",
                desc: "View results and measure your improvement.",
                img: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=80",
                link: "/results",
              },
              {
                title: "Personal Dashboard",
                desc: "Access your quizzes and track personal stats in one place.",
                img: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?q=80&w=2151&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                link: "/my-profile",
              },
              {
                title: "Student Results",
                desc: "Teachers can view and analyze student performance.",
                img: "https://media.istockphoto.com/id/2152087248/photo/university-students-discussing-exam-results.jpg?s=1024x1024&w=is&k=20&c=frJQNHgx_tUkRwVk5fNxgPuAW5MrE8ZcRK6L4OP0vog=",
                link: "/student-results",
              },
              {
                title: "Instant Feedback",
                desc: "Get real-time feedback after completing quizzes.",
                img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1170&auto=format&fit=crop",
                link: "/feedback",
              },
            ].map((feature, index) => (
              <Grid
                item
                key={index}
                xs={12}
                sm={6}
                md={4}
                display="flex"
                justifyContent="center"
              >
                <Card
                  sx={{
                    height: "100%",
                    maxWidth: "290px",
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    borderRadius: 3,
                    boxShadow: 3,
                    backgroundColor: "background.paper",
                    transition: "transform 0.3s, box-shadow 0.3s",
                    textAlign: "center",
                    "&:hover": {
                      transform: "translateY(-6px) scale(1.02)",
                      boxShadow: 6,
                    },
                  }}
                >
                  <CardMedia
                    component="img"
                    image={feature.img}
                    alt={feature.title}
                    height="180"
                  />
                  <CardContent sx={{ flexGrow: 1, textAlign: "center" }}>
                    <Typography
                      variant="h6"
                      fontWeight="bold"
                      color="text.primary"
                    >
                      {feature.title}
                    </Typography>
                    <Typography color="text.secondary">
                      {feature.desc}
                    </Typography>
                    <CardActions>
                      <Button
                        size="medium"
                        variant="contained"
                        color="primary"
                        href={feature.link}
                        sx={{ mt: 2 }}
                      >
                        Learn More
                      </Button>
                    </CardActions>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Container>
    </>
  );
}
