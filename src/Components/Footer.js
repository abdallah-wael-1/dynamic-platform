import { AppBar, Toolbar, Typography } from "@mui/material";
import "../App.css";
export default function Footer() {
  return (
    <AppBar position="static" color="primary" component="footer" sx={{ mt: 8 }}>
      <Toolbar sx={{ justifyContent: "center" }}>
        <Typography variant="h6" color="inherit" textAlign="center">
          © {new Date().getFullYear()} Platform by{" "}
          <a
            href="https://www.linkedin.com/in/abdallah-wael-56a215357"
            target="_blank"
            rel="noopener noreferrer"
            className="linkedin-footer"
          >
          Abdallah Wael
          </a>
          . All rights reserved.
        </Typography>
      </Toolbar>
    </AppBar>
  );
}
