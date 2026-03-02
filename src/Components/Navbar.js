import {
  AppBar,
  Toolbar,
  Button,
  Typography,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import QuizIcon from "@mui/icons-material/Quiz";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import InfoIcon from "@mui/icons-material/Info";
import ContactMailIcon from "@mui/icons-material/ContactMail";
import { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import MaterialUISwitch from "./MaterialUISwitch";

export default function Navbar({ toggleMode, currentMode }) {
  const [open, setOpen] = useState(false);

  const handleDrawerToggle = () => {
    setOpen(!open);
  };

  const navLinks = [
    { title: "Home", path: "/", icon: <HomeIcon /> },
    { title: "Quizzes", path: "/quizzes", icon: <QuizIcon /> },
    { title: "Lessons", path: "/lessons", icon: <MenuBookIcon /> },
    { title: "Register", path: "/register", icon: <PersonAddIcon /> },
    { title: "Profile", path: "/my-profile", icon: <AccountCircleIcon /> },
    { title: "About Us", path: "/about-us", icon: <InfoIcon /> },
    { title: "Contact Us", path: "/contact-us", icon: <ContactMailIcon /> },
  ];

  return (
    <>
      <AppBar position="static" color="primary">
        <Toolbar>
          {/* Logo */}
          <Typography
            variant="h6"
            component="div"
            sx={{ flexGrow: 1, fontWeight: "bold" }}
          >
            LOGO
          </Typography>

          {/* Links for desktop */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              gap: 2,
              alignItems: "center",
            }}
          >
            {navLinks.map((link) => (
              <Button
                key={link.title}
                color="inherit"
                component={RouterLink}
                to={link.path}
                startIcon={link.icon}
              >
                {link.title}
              </Button>
            ))}

            {/* Light/Dark Switch */}
            <MaterialUISwitch
              checked={currentMode === "dark"}
              onChange={toggleMode}
            />
          </Box>

          {/* Menu button for mobile */}
          <IconButton
            sx={{ display: { xs: "flex", md: "none" } }}
            color="inherit"
            edge="end"
            onClick={handleDrawerToggle}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Drawer for mobile */}
      <Drawer anchor="right" open={open} onClose={handleDrawerToggle}>
        <Box sx={{ width: 250 }} role="presentation">
          <List>
            {navLinks.map((link) => (
              <ListItem key={link.title} disablePadding>
                <ListItemButton
                  component={RouterLink}
                  to={link.path}
                  onClick={handleDrawerToggle}
                >
                  <ListItemIcon>{link.icon}</ListItemIcon>
                  <ListItemText primary={link.title} />
                </ListItemButton>
              </ListItem>
            ))}
            <ListItem>
              <MaterialUISwitch
                checked={currentMode === "dark"}
                onChange={toggleMode}
              />
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </>
  );
}
