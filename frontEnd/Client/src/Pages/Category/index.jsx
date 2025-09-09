import React, { useEffect, useState } from "react";
import {
  Stack,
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
import toast from "react-hot-toast";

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
const categories = ["Development", "Design", "Business", "Technology", "Lifestyle", "Productivity"];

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

export default function Category() {
  const [categoriesState, setCategoriesState] = useState([]);
  const categoriess = categoriesState?.length > 0 ? categoriesState : categories
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(import.meta.env.VITE_API + "api/categories");
        const data = await res.json();
        console.log(data?.data)
        setCategoriesState(data?.data);
        toast.success("اطلاعات با موفقیت دریافت شدند")
      } catch (error) {
        toast.error("خطا در دریافت اطلاعات");
        console.log(error);
      }
    })();
  }, []);
  return (
    <Stack
      sx={{
        px: "5%",
        py: "2%",
      }}
    >
      <Stack>
        <Typography variant="h5" color="secondary">
          Categories
        </Typography>
        <Stack direction={"row"} gap={"2rem"} flexWrap={"wrap"} mt={"2rem"}>
          {categoriess?.map((e, index) => {
            return (
              <Stack
                direction={"row"}
                sx={{
                  width: "300px",
                  height: "100px",
                  borderRadius: "1rem",
                  gap: "2rem",
                  boxShadow: "0 0 15px 1px lightgray",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                category :
                <Typography
                  sx={{
                    color: "red",
                    fontWeight: "bold",
                    transform: "rotate(-40deg)",
                    width: "max-content",
                  }}
                >
                  {e?.title || e}
                </Typography>
              </Stack>
            );
          })}
        </Stack>
      </Stack>
    </Stack>
  );
}
