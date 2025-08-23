import { Divider, Stack, Typography } from "@mui/material";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import React from "react";
import { useNavigate } from "react-router-dom";

export default function SideBar() {
  const navigate = useNavigate();
  const menuItems = [
    { icon: AcUnitIcon, name: "صفحه اصلی", path: "/" },
    { icon: AcUnitIcon, name: "کاربر ها", path: "/users" },
    { icon: AcUnitIcon, name: "دسته بندی ها", path: "/categories" },
    { icon: AcUnitIcon, name: "پست ها", path: "/posts" },
    { icon: AcUnitIcon, name: "نظرات ", path: "/comments" },
  ];
  const showItems = menuItems?.map((e, index) => {
    const Icon = e?.icon;
    return (
      <Stack
        onClick={() => navigate(e?.path)}
        direction={"row-reverse"}
        sx={{ justifyContent: "space-between", py: "8px", my: "2px", cursor: "pointer" }}
      >
        <Typography>{e?.name}</Typography>
        <Icon />
      </Stack>
    );
  });
  return (
    <Stack
      sx={{
        px: "16px",
        bgcolor: "darkblue",
        color: "white",
        width: "300px",
        height: "100vh",
        py: "32px",
      }}
    >
      <Stack></Stack>
      <Divider sx={{ bgcolor: "gray" }} />
      <Stack>{showItems}</Stack>
    </Stack>
  );
}
