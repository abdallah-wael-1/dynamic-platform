import { Routes, Route } from "react-router-dom";
import HomePage from "./Pages/HomePage";
import LoginPage from "./Pages/LoginPage";
import RegisterPage from "./Pages/RegisterPage";
import QuizListPage from "./Pages/QuizListPage";
import NotFoundPage from "./Pages/NotFoundPage";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import MyProfilePage from "./Pages/MyProfilePage";
import LessonPage from "./Pages/LessonsPage";
import TakeQuizPage from "./Pages/TakeQuizPage";
import AboutUs from "./Pages/AboutUs";
import ContactUs from "./Pages/ContactUs";
import { Box } from "@mui/material";
import ScrollToTopButton from "./Components/ScrollToTopButton";
function App({ currentMode, toggleMode }) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
      }}
    >
      <Navbar currentMode={currentMode} toggleMode={toggleMode} />

      <Box sx={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/quizzes" element={<QuizListPage />} />
          <Route path="/take-quiz/:id" element={<TakeQuizPage />} />
          <Route path="/lessons" element={<LessonPage />} />
          <Route path="/my-profile" element={<MyProfilePage />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Box>

      <Footer />
      <ScrollToTopButton />
    </Box>
  );
}

export default App;
