import React, { useState, useEffect } from "react";
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  Paper,
  CardMedia,
  useTheme,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import PlayCircleOutlineIcon from "@mui/icons-material/PlayCircleOutline";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

export default function LessonsPage() {
  const theme = useTheme();
  const textColor = theme.palette.mode === "dark" ? "#ffffff" : "#000000";
  const cardBg =
    theme.palette.mode === "dark" ? "rgba(255,255,255,0.05)" : "#fafafa";

  const [lessons, setLessons] = useState(() => {
    const saved = localStorage.getItem("lessons");
    return saved ? JSON.parse(saved) : [];
  });

  const user = {
    name: " Abdallah Wael",
    role: "teacher",
  };

  const [newLesson, setNewLesson] = useState({
    title: "",
    description: "",
    videoUrl: "",
  });

  const [editLessonId, setEditLessonId] = useState(null);
  const [editLessonData, setEditLessonData] = useState({
    title: "",
    description: "",
  });

  const [watchLesson, setWatchLesson] = useState(null);

  // حفظ الدروس في localStorage
  useEffect(() => {
    localStorage.setItem("lessons", JSON.stringify(lessons));
  }, [lessons]);

  const convertYouTubeLink = (url) => {
    if (url.includes("youtube.com/watch?v=")) {
      return url.replace("watch?v=", "embed/");
    } else if (url.includes("youtu.be/")) {
      return url.replace("youtu.be/", "www.youtube.com/embed/");
    }
    return url;
  };

  const handleUpload = () => {
    if (!newLesson.title || !newLesson.videoUrl) {
      alert("Please add title and YouTube video URL!");
      return;
    }

    const embedUrl = convertYouTubeLink(newLesson.videoUrl);

    setLessons([
      ...lessons,
      {
        id: lessons.length + 1,
        title: newLesson.title,
        description: newLesson.description,
        videoUrl: embedUrl,
      },
    ]);
    setNewLesson({ title: "", description: "", videoUrl: "" });
  };

  const handleDelete = (id) => {
    setLessons(lessons.filter((lesson) => lesson.id !== id));
  };

  const handleEditInit = (lesson) => {
    setEditLessonId(lesson.id);
    setEditLessonData({ title: lesson.title, description: lesson.description });
  };

  const handleEditSave = (id) => {
    setLessons(
      lessons.map((lesson) =>
        lesson.id === id
          ? {
              ...lesson,
              title: editLessonData.title,
              description: editLessonData.description,
            }
          : lesson
      )
    );
    setEditLessonId(null);
  };

  return (
    <Container
      sx={{
        py: 5,
        minHeight: "100vh",
        backgroundColor: theme.palette.background.default,
      }}
    >
      <Typography
        variant="h4"
        fontWeight="bold"
        gutterBottom
        textAlign="center"
        sx={{ color: textColor }}
      >
        📚 Lessons
      </Typography>

      {/* Upload Section (teacher only) */}
      {user.role === "teacher" && (
        <Paper
          elevation={3}
          sx={{
            p: 3,
            mb: 4,
            borderRadius: 3,
            backgroundColor: cardBg,
          }}
        >
          <Typography
            variant="h6"
            fontWeight="bold"
            mb={2}
            sx={{ color: textColor }}
          >
            Add New Lesson
          </Typography>

          <TextField
            label="Lesson Title"
            fullWidth
            value={newLesson.title}
            onChange={(e) =>
              setNewLesson({ ...newLesson, title: e.target.value })
            }
            sx={{ mb: 2, input: { color: textColor } }}
          />

          <TextField
            label="Description"
            fullWidth
            value={newLesson.description}
            onChange={(e) =>
              setNewLesson({ ...newLesson, description: e.target.value })
            }
            sx={{ mb: 2, input: { color: textColor } }}
          />

          <TextField
            label="YouTube URL (e.g. https://youtu.be/...)"
            fullWidth
            value={newLesson.videoUrl}
            onChange={(e) =>
              setNewLesson({ ...newLesson, videoUrl: e.target.value })
            }
            sx={{ mb: 2, input: { color: textColor } }}
          />

          {newLesson.videoUrl && (
            <Box
              sx={{
                borderRadius: 2,
                overflow: "hidden",
                border: "1px solid #ccc",
                mb: 2,
              }}
            >
              <iframe
                width="100%"
                height="315"
                src={convertYouTubeLink(newLesson.videoUrl)}
                title="Lesson Preview"
                allowFullScreen
              />
            </Box>
          )}

          <Button
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
            onClick={handleUpload}
          >
            Upload Lesson
          </Button>
        </Paper>
      )}

      {/* Lessons List */}
      <Grid container spacing={3}>
        {lessons.map((lesson) => (
          <Grid item key={lesson.id} xs={12} sm={6} md={4}>
            <Card
              sx={{
                borderRadius: 3,
                boxShadow: 3,
                overflow: "hidden",
                backgroundColor: cardBg,
              }}
            >
              <CardMedia
                component="iframe"
                height="180"
                src={lesson.videoUrl}
                title={lesson.title}
                allowFullScreen
              />

              <CardContent>
                {editLessonId === lesson.id ? (
                  <Box
                    sx={{ display: "flex", flexDirection: "column", gap: 1 }}
                  >
                    <TextField
                      label="Lesson Title"
                      value={editLessonData.title}
                      onChange={(e) =>
                        setEditLessonData({
                          ...editLessonData,
                          title: e.target.value,
                        })
                      }
                      sx={{ input: { color: textColor } }}
                    />
                    <TextField
                      label="Description"
                      value={editLessonData.description}
                      onChange={(e) =>
                        setEditLessonData({
                          ...editLessonData,
                          description: e.target.value,
                        })
                      }
                      sx={{ input: { color: textColor } }}
                    />
                    <Button
                      variant="contained"
                      color="success"
                      onClick={() => handleEditSave(lesson.id)}
                    >
                      Save
                    </Button>
                  </Box>
                ) : (
                  <>
                    <Typography
                      variant="h6"
                      fontWeight="bold"
                      sx={{ color: textColor }}
                    >
                      {lesson.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      mb={2}
                      sx={{ color: textColor, opacity: 0.8 }}
                    >
                      {lesson.description}
                    </Typography>

                    <Box
                      sx={{ display: "flex", flexDirection: "column", gap: 1 }}
                    >
                      <Button
                        variant="contained"
                        startIcon={<PlayCircleOutlineIcon />}
                        onClick={() => setWatchLesson(lesson)}
                      >
                        Watch
                      </Button>

                      {user.role === "teacher" && (
                        <>
                          <Button
                            variant="outlined"
                            color="warning"
                            startIcon={<EditIcon />}
                            onClick={() => handleEditInit(lesson)}
                          >
                            Edit
                          </Button>
                          <Button
                            variant="outlined"
                            color="error"
                            startIcon={<DeleteIcon />}
                            onClick={() => handleDelete(lesson.id)}
                          >
                            Delete
                          </Button>
                        </>
                      )}
                    </Box>
                  </>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Watch Dialog */}
      {watchLesson && (
        <Dialog
          open={true}
          onClose={() => setWatchLesson(null)}
          maxWidth="md"
          fullWidth
        >
          <DialogTitle sx={{ color: textColor }}>
            {watchLesson.title}
          </DialogTitle>
          <DialogContent>
            <iframe
              width="100%"
              height="400"
              src={watchLesson.videoUrl}
              title="Lesson Video"
              allowFullScreen
              style={{ borderRadius: 10 }}
            />
            <Typography mt={2} sx={{ color: textColor }}>
              {watchLesson.description}
            </Typography>
          </DialogContent>
        </Dialog>
      )}
    </Container>
  );
}
