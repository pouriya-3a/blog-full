import React from "react";
import { Container, Typography, Grid, Box, IconButton } from "@mui/material";
import {
  Search,
  Menu,
  Facebook,
  Twitter,
  Instagram,
  Email,
  KeyboardArrowUp,
} from "@mui/icons-material";

export default function Footer() {
  const categories = [
    "Development",
    "Design",
    "Business",
    "Technology",
    "Lifestyle",
    "Productivity",
  ];

  return (
    <>
      {/* Footer */}
      <Box component="footer" sx={{ bgcolor: "grey.100", p: 6, mt: 8 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="h6" gutterBottom>
                BlogSpace
              </Typography>
              <Typography variant="body2" color="text.secondary">
                A modern blogging platform for developers and designers to share their insights and
                experiences.
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="h6" gutterBottom>
                Categories
              </Typography>
              {categories.slice(0, 4).map((category) => (
                <Typography key={category} variant="body2" display="block" gutterBottom>
                  {category}
                </Typography>
              ))}
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="h6" gutterBottom>
                Links
              </Typography>
              <Typography variant="body2" display="block" gutterBottom>
                About
              </Typography>
              <Typography variant="body2" display="block" gutterBottom>
                Contact
              </Typography>
              <Typography variant="body2" display="block" gutterBottom>
                Privacy Policy
              </Typography>
              <Typography variant="body2" display="block" gutterBottom>
                Terms of Service
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="h6" gutterBottom>
                Connect With Us
              </Typography>
              <Box sx={{ display: "flex", gap: 1 }}>
                <IconButton>
                  <Facebook />
                </IconButton>
                <IconButton>
                  <Twitter />
                </IconButton>
                <IconButton>
                  <Instagram />
                </IconButton>
                <IconButton>
                  <Email />
                </IconButton>
              </Box>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                Subscribe to our newsletter for updates.
              </Typography>
            </Grid>
          </Grid>
          <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 4 }}>
            © {new Date().getFullYear()} BlogSpace. All rights reserved.
          </Typography>
        </Container>
      </Box>
    </>
  );
}
