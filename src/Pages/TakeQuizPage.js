// src/pages/TakeQuizPage.js

import React, { useState, useEffect } from "react";
import {
  Paper,
  Typography,
  Button,
  RadioGroup,
  FormControlLabel,
  Radio,
  Container,
  Box,
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import quizzes from "../data/quizzesData";

// ✅ الخطوة 1: نحول الكويزات لمصفوفة مرة واحدة هنا عشان نعرف الـ index
const quizListArray = Object.values(quizzes);

export default function TakeQuizPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const quiz = quizzes[id];

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState("");
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);

  useEffect(() => {
    setIndex(0);
    setScore(0);
    setSelected("");
    setAnswers([]);
    setFinished(false);
  }, [id]);

  if (!quiz)
    return (
      <Typography align="center" sx={{ mt: 6 }}>
        Quiz not found.
      </Typography>
    );

  const total = quiz.questions.length;
  const progress = Math.round((index / total) * 100);
  const q = quiz.questions[index];

  const handleNext = () => {
    if (!selected) return;
    const correct = selected === q.answer;

    if (correct) setScore((s) => s + 1);

    setAnswers((prev) => [
      ...prev,
      {
        question: q.question,
        selected,
        correctAnswer: q.answer,
        isCorrect: correct,
      },
    ]);

    if (index + 1 < total) {
      setIndex((i) => i + 1);
      setSelected("");
    } else {
      // خلص الكويز
      setFinished(true);
      setOpenDialog(true);

      const finalScore = score + (correct ? 1 : 0);

      // تخزين النتيجة (الكود ده سليم)
      const stored = JSON.parse(localStorage.getItem("quizResults") || "[]");
      stored.push({
        quizId: quiz.id,
        title: quiz.title,
        score: finalScore,
        total,
        date: new Date().toISOString(),
      });
      localStorage.setItem("quizResults", JSON.stringify(stored));

      // ✅ الخطوة 2: منطق فتح الكويز التالي
      if (finalScore > 0) {
        const currentQuizIndex = quizListArray.findIndex((q) => q.id === id);
        const highestUnlockedQuizIndex = parseInt(
          localStorage.getItem("highestUnlockedQuizIndex") || "0",
          10
        );

        // نفتح الكويز التالي فقط لو كان الكويز الحالي هو آخر كويز مفتوح
        if (currentQuizIndex === highestUnlockedQuizIndex) {
          const nextQuizIndex = currentQuizIndex + 1;
          // نتأكد إن فيه كويز تالي أصلًا
          if (nextQuizIndex < quizListArray.length) {
            localStorage.setItem(
              "highestUnlockedQuizIndex",
              nextQuizIndex.toString()
            );
          }
        }
      }
    }
  };

  const handleCloseDialog = () => setOpenDialog(false);

  // ... The rest of the component (the JSX for displaying results and questions) remains the same ...
  if (finished) {
    return (
      <Container maxWidth="md">
        <Paper sx={{ p: 4, mt: 6, borderRadius: 3, boxShadow: 4 }}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            {quiz.title} - Results
          </Typography>
          <Typography variant="h6" sx={{ mb: 2 }}>
            You scored {score} out of {total}
          </Typography>

          {answers.map((a, i) => (
            <Box
              key={i}
              sx={{
                mb: 2,
                p: 2,
                borderRadius: 2,
                border: "1px solid #ccc",
                backgroundColor: a.isCorrect ? "#e8f5e9" : "#ffebee",
              }}
            >
              <Typography
                variant="subtitle1"
                fontWeight="bold"
                style={{ color: "black" }}
              >
                Q{i + 1}: {a.question}
              </Typography>
              <Typography variant="body1" style={{ color: "black" }}>
                Your answer:{" "}
                <span style={{ fontWeight: "bold" }}>{a.selected}</span>{" "}
                {a.isCorrect ? "✅" : "❌"}
              </Typography>
              {!a.isCorrect && (
                <Typography variant="body2" color="black">
                  Correct answer: {a.correctAnswer}
                </Typography>
              )}
            </Box>
          ))}

          <Box sx={{ display: "flex", justifyContent: "space-between", mt: 3 }}>
            <Button variant="outlined" onClick={() => navigate("/quizzes")}>
              Back to Quizzes
            </Button>
            <Button
              variant="contained"
              color="primary"
              onClick={() => navigate("/my-profile")}
            >
              View My Results
            </Button>
          </Box>
        </Paper>

        <Dialog open={openDialog} onClose={handleCloseDialog}>
          <DialogTitle>Quiz Completed 🎉</DialogTitle>
          <DialogContent>
            <Typography>
              You got <b>{score}</b> out of <b>{total}</b> questions correct!
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>OK</Button>
          </DialogActions>
        </Dialog>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm">
      <Paper sx={{ p: 4, mt: 6, borderRadius: 3, boxShadow: 4 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          {quiz.title}
        </Typography>

        <Box sx={{ my: 2 }}>
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{ height: 10, borderRadius: 5 }}
          />
          <Typography variant="body2" sx={{ mt: 1 }}>
            Question {index + 1} / {total}
          </Typography>
        </Box>

        <Box sx={{ mb: 2 }}>
          <Typography variant="h6" fontWeight="bold">
            Q{index + 1}: {q.question}
          </Typography>
        </Box>

        <RadioGroup
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
        >
          {q.options.map((opt, i) => (
            <FormControlLabel
              key={i}
              value={opt}
              control={<Radio />}
              label={opt}
            />
          ))}
        </RadioGroup>

        <Box sx={{ display: "flex", justifyContent: "space-between", mt: 3 }}>
          <Button variant="outlined" onClick={() => navigate(-1)}>
            Back
          </Button>
          <Button variant="contained" onClick={handleNext} disabled={!selected}>
            {index + 1 < total ? "Next" : "Finish"}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}
