import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Button,
  Box,
  AppBar,
  Toolbar,
  IconButton,
  Divider,
  Chip,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Fab,
} from "@mui/material";
import {
  Search,
  Menu,
  Facebook,
  Twitter,
  Instagram,
  Email,
  KeyboardArrowUp,
} from "@mui/icons-material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import toast from "react-hot-toast";

// Create a custom theme
const theme = createTheme({
  palette: {
    primary: {
      main: "#3f51b5",
    },
    secondary: {
      main: "#f50057",
    },
  },
  typography: {
    h4: {
      fontWeight: 600,
    },
    h5: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 600,
    },
  },
});

// Sample data for blog posts
const featuredPost = {
  title: "lets be honest this is full chatgpt and deepseek work",
  date: "April 15, 2023",
  description:
    "content will be ready in one sec and fourty five miniute drive. content will be ready in one sec and fourty five miniute drive content will be ready in one sec and fourty five miniute drive",
  image: "https://source.unsplash.com/random/1200x600?coding",
  imageText: "Featured post image",
  category: "Tutorial",
};

const posts = [
  {
    title: "Advanced React Patterns",
    date: "April 12, 2023",
    description:
      "Explore advanced React patterns to make your components more reusable and maintainable.",
    image: "https://source.unsplash.com/random/600x400?react",
    imageLabel: "React patterns",
    category: "Development",
  },
  {
    title: "CSS-in-JS Solutions Comparison",
    date: "April 10, 2023",
    description: "Comparing different CSS-in-JS solutions for your next React project.",
    image: "https://source.unsplash.com/random/600x400?css",
    imageLabel: "CSS comparison",
    category: "Design",
  },
  {
    title: "State Management in 2023",
    date: "April 5, 2023",
    description: "An overview of modern state management solutions for React applications.",
    image: "https://source.unsplash.com/random/600x400?data",
    imageLabel: "State management",
    category: "Development",
  },
  {
    title: "Building Accessible Web Apps",
    date: "April 2, 2023",
    description: "Learn how to make your web applications accessible to everyone.",
    image: "https://source.unsplash.com/random/600x400?accessibility",
    imageLabel: "Accessibility",
    category: "Design",
  },
];

const popularPosts = [
  {
    title: "React Hooks Explained",
    comments: 24,
    category: "Development",
  },
  {
    title: "Dark Mode Implementation",
    comments: 19,
    category: "Design",
  },
  {
    title: "Next.js vs Gatsby",
    comments: 32,
    category: "Development",
  },
];

const categories = ["Development", "Design", "Business", "Technology", "Lifestyle", "Productivity"];

function Home() {
  const [postsState, setPostsState] = useState([]);
  const postss = postsState?.length > 0 ? postsState : posts;
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(import.meta.env.VITE_API + "api/posts");
        const data = await res.json();
        console.log(data?.data);
        setPostsState(data?.data);
        toast.success("اطلاعات با موفقیت دریافت شدند");
      } catch (error) {
        toast.error("خطا در دریافت اطلاعات");
        console.log(error);
      }
    })();
  }, []);
  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ flexGrow: 1 }}>
        {/* Header */}

        <Container maxWidth="lg" sx={{ mt: 4 }}>
          {/* Featured post */}
          <Paper
            sx={{
              position: "relative",
              backgroundColor: "grey.800",
              color: "#fff",
              mb: 4,
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
              backgroundImage: `url(${featuredPost.image})`,
              borderRadius: 2,
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                position: "absolute",
                top: 0,
                bottom: 0,
                right: 0,
                left: 0,
                backgroundColor: "rgba(0,0,0,.3)",
              }}
            />
            <Grid container>
              <Grid item md={6}>
                <Box
                  sx={{
                    position: "relative",
                    p: { xs: 3, md: 6 },
                    pr: { md: 0 },
                  }}
                >
                  <Typography component="h1" variant="h3" color="inherit" gutterBottom>
                    {featuredPost.title}
                  </Typography>
                  <Typography variant="h5" color="inherit" paragraph>
                    {featuredPost.description}
                  </Typography>
                  <Button variant="contained" sx={{ mt: 2 }}>
                    Read More
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </Paper>

          <Grid container spacing={4}>
            {/* Main content */}
            <Grid item xs={12} md={8}>
              <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                Articles
              </Typography>
              <Divider sx={{ mb: 3 }} />

              {/* Posts grid */}
              <Grid container spacing={4}>
                {postss.map((post) => (
                  <Grid
                    item
                    key={post.title}
                    size={{
                      xs: 12,
                      md: 6,
                    }}
                  >
                    <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
                      <CardContent sx={{ flexGrow: 1 }}>
                        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                          <Chip label={post?.categoryId} size="small" color="primary" />
                          <Typography variant="caption" color="text.secondary">
                            { post?.createdAt || post.crea }
                          </Typography>
                        </Box>
                        <Typography gutterBottom variant="h6" component="h2">
                          {post.title}
                        </Typography>
                        <Typography>{post.description}</Typography>
                      </CardContent>
                      <CardActions>
                        <Button size="small" color="primary">
                          Read more
                        </Button>
                        <Button size="small" color="primary">
                          Share
                        </Button>
                      </CardActions>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Grid>

            {/* Sidebar */}
            <Grid item xs={12} md={4}>
              {/* About section */}
              <Paper elevation={0} sx={{ p: 3, mb: 3, bgcolor: "grey.50" }}>
                <Typography variant="h6" gutterBottom>
                  About BlogSpace
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  Welcome to BlogSpace, where we share insights about web development, design, and
                  technology trends. Join our community of developers and designers!
                </Typography>
                <Button variant="outlined" size="small">
                  Learn More
                </Button>
              </Paper>

              {/* Categories */}
              <Paper elevation={0} sx={{ p: 3, mb: 3, bgcolor: "grey.50" }}>
                <Typography variant="h6" gutterBottom>
                  Categories
                </Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                  {categories.map((category) => (
                    <Chip key={category} label={category} size="small" variant="outlined" />
                  ))}
                </Box>
              </Paper>

              {/* Popular posts */}
              <Paper elevation={0} sx={{ p: 3, bgcolor: "grey.50" }}>
                <Typography variant="h6" gutterBottom>
                  Popular Posts
                </Typography>
                <List>
                  {popularPosts.map((post, index) => (
                    <React.Fragment key={post.title}>
                      <ListItem alignItems="flex-start">
                        <ListItemAvatar>
                          <Avatar>{index + 1}</Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary={post.title}
                          secondary={
                            <React.Fragment>
                              <Typography variant="caption" display="block">
                                {post.category}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {post.comments} comments
                              </Typography>
                            </React.Fragment>
                          }
                        />
                      </ListItem>
                      {index < popularPosts.length - 1 && (
                        <Divider variant="inset" component="li" />
                      )}
                    </React.Fragment>
                  ))}
                </List>
              </Paper>
            </Grid>
          </Grid>
        </Container>

        {/* Scroll to top button */}
        <Fab
          color="primary"
          aria-label="scroll back to top"
          onClick={scrollToTop}
          sx={{
            position: "fixed",
            bottom: 16,
            right: 16,
          }}
        >
          <KeyboardArrowUp />
        </Fab>
      </Box>
    </ThemeProvider>
  );
}

export default Home;
