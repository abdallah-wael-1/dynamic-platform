import React, { useEffect, useState } from "react";
import {
  Avatar,
  Card,
  Typography,
  Box,
  Button,
  Grid,
  CardContent,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  IconButton,
} from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import SchoolIcon from "@mui/icons-material/School";
import QuizIcon from "@mui/icons-material/Quiz";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";

export default function MyProfilePage() {
  const [open, setOpen] = useState(false);
  const [openImage, setOpenImage] = useState(false);
  const [user, setUser] = useState(null);
  const [results, setResults] = useState([]);
  const [confirmDialog, setConfirmDialog] = useState(false); // تأكيد مسح quiz results
  const [confirmDeleteImage, setConfirmDeleteImage] = useState(false); // تأكيد مسح الصورة

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("userData") || "null");
    if (storedUser) setUser(storedUser);

    const storedResults = JSON.parse(
      localStorage.getItem("quizResults") || "[]"
    );
    setResults(storedResults.reverse());
  }, []);

  const handleSave = () => {
    localStorage.setItem("userData", JSON.stringify(user));
    setOpen(false);
  };

  // عند الضغط على أيقونة حذف الصورة يظهر دايلوج التأكيد
  const handleDeleteImageClick = () => {
    setConfirmDeleteImage(true);
  };

  // الحذف الفعلي للصورة بعد التأكيد
  const handleConfirmDeleteImage = () => {
    const updated = { ...user, image: "" };
    setUser(updated);
    localStorage.setItem("userData", JSON.stringify(updated));
    setConfirmDeleteImage(false);
  };

  if (!user) {
    return (
      <Typography align="center" sx={{ mt: 10 }} variant="h6">
        ❌ No user data found. Please register/login first.
      </Typography>
    );
  }

  return (
    <Box sx={{ p: { xs: 2, md: 4 } }}>
      <Card sx={{ p: 4, boxShadow: 4, borderRadius: 3 }}>
        {/* صورة المستخدم */}
        <Box
          sx={{
            position: "relative",
            width: 130,
            height: 130,
            margin: "0 auto",
            mb: 3,
          }}
        >
          <Avatar
            src={user.image || ""}
            alt={user.fullName}
            sx={{
              width: "100%",
              height: "100%",
              border: "3px solid #1976d2",
              cursor: user.image ? "pointer" : "default",
            }}
            onClick={() => user.image && setOpenImage(true)}
          />

          <IconButton
            sx={{
              position: "absolute",
              bottom: 0,
              right: 0,
              backgroundColor: "#1976d2",
              color: "white",
              width: 35,
              height: 35,
              border: "2px solid white",
              "&:hover": { backgroundColor: "#1565c0" },
            }}
            onClick={() => document.getElementById("upload-image")?.click()}
          >
            <AddIcon />
          </IconButton>

          {user.image && (
            <IconButton
              sx={{
                position: "absolute",
                bottom: 0,
                left: 0,
                backgroundColor: "#d32f2f",
                color: "white",
                width: 35,
                height: 35,
                border: "2px solid white",
                "&:hover": { backgroundColor: "#b71c1c" },
              }}
              onClick={handleDeleteImageClick}
            >
              <DeleteIcon />
            </IconButton>
          )}

          <input
            id="upload-image"
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            onChange={(e) => {
              const file = e.target.files[0];
              if (file) {
                const reader = new FileReader();
                reader.onloadend = () => {
                  const img = reader.result;
                  const updated = { ...user, image: img };
                  setUser(updated);
                  localStorage.setItem("userData", JSON.stringify(updated));
                };
                reader.readAsDataURL(file);
              }
            }}
          />
        </Box>

        <Typography
          variant="h5"
          sx={{ mt: 1, fontWeight: "bold", textAlign: "center" }}
        >
          {user.fullName}
        </Typography>

        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          gap={1}
          sx={{ mt: 1 }}
        >
          <EmailIcon color="action" fontSize="small" />
          <Typography variant="body1" color="text.secondary">
            {user.email}
          </Typography>
        </Box>

        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          gap={1}
          sx={{ mt: 1 }}
        >
          <SchoolIcon color="action" fontSize="small" />
          <Typography variant="body2">Role: {user.role}</Typography>
        </Box>

        <Box textAlign="center">
          <Button
            variant="contained"
            sx={{ mt: 3, borderRadius: 2 }}
            onClick={() => setOpen(true)}
          >
            Edit Profile
          </Button>
        </Box>

        <Divider sx={{ my: 3 }} />

        <Typography
          variant="h6"
          sx={{
            mb: 2,
            fontWeight: "bold",
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <QuizIcon color="primary" /> My Quiz Results
        </Typography>

        <Grid container spacing={2}>
          {results.length === 0 && (
            <Typography variant="body2" color="text.secondary">
              You haven't taken any quizzes yet.
            </Typography>
          )}
          {results.map((r, i) => (
            <Grid item xs={12} sm={6} md={4} key={i}>
              <Card sx={{ p: 2, textAlign: "center", borderRadius: 2 }}>
                <CardContent>
                  <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                    {r.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Score: {r.score} / {r.total}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ display: "block", mt: 1 }}
                  >
                    {new Date(r.date).toLocaleString()}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* زر مسح النتائج */}
        {results.length > 0 && (
          <Box display="flex" justifyContent="flex-end" mt={2}>
            <Button
              variant="outlined"
              color="error"
              onClick={() => setConfirmDialog(true)}
            >
              Clear My Quiz Results
            </Button>
          </Box>
        )}
      </Card>

      {/* Dialog تعديل البيانات */}
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Edit Profile</DialogTitle>
        <DialogContent
          sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}
        >
          <TextField
            autoFocus
            margin="dense"
            label="Full Name"
            value={user.fullName}
            onChange={(e) => setUser({ ...user, fullName: e.target.value })}
          />
          <TextField
            label="Email"
            value={user.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
          />
          <TextField
            label="Role"
            value={user.role}
            onChange={(e) => setUser({ ...user, role: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleSave} variant="contained">
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* Dialog الصورة المكبرة */}
      <Dialog
        open={openImage}
        onClose={() => setOpenImage(false)}
        maxWidth="md"
      >
        <DialogContent sx={{ p: 0 }}>
          <img
            src={user.image}
            alt="Profile"
            style={{ width: "100%", height: "auto", borderRadius: "8px" }}
          />
        </DialogContent>
      </Dialog>

      {/* Dialog تأكيد مسح نتائج الاختبارات */}
      <Dialog open={confirmDialog} onClose={() => setConfirmDialog(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to clear all your quiz results?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmDialog(false)}>Cancel</Button>
          <Button
            variant="contained"
            color="error"
            onClick={() => {
              localStorage.removeItem("quizResults");
              setResults([]);
              setConfirmDialog(false);
            }}
          >
            Yes, Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Dialog تأكيد مسح الصورة */}
      <Dialog
        open={confirmDeleteImage}
        onClose={() => setConfirmDeleteImage(false)}
      >
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete your profile image?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmDeleteImage(false)}>Cancel</Button>
          <Button
            variant="contained"
            color="error"
            onClick={handleConfirmDeleteImage}
          >
            Yes, Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
