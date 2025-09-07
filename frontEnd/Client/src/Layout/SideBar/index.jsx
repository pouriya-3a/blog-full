import { Divider, Stack, Typography } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import CategoryIcon from "@mui/icons-material/Category";
import InventoryIcon from "@mui/icons-material/Inventory";
import ChatIcon from "@mui/icons-material/Chat";

import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function SideBar() {
  const navigate = useNavigate();
  const location = useLocation().pathname;
  const menuItems = [
    { icon: HomeIcon, name: "صفحه اصلی", path: "/" },
    { icon: PeopleAltIcon, name: "کاربر ها", path: "/users" },
    { icon: CategoryIcon, name: "دسته بندی ها", path: "/categories" },
    { icon: InventoryIcon, name: "پست ها", path: "/posts" },
    { icon: ChatIcon, name: "نظرات ", path: "/comments" },
  ];
  const showItems = menuItems?.map((e, index) => {
    const Icon = e?.icon;
    return (
      <Stack
      key={index}
        onClick={() => navigate(e?.path)}
        direction={"row-reverse"}
        sx={{ justifyContent: "space-between", py: "8px", my: "2px", cursor: "pointer" ,
          bgcolor:location == 'e?.path' ? "lightblue" : ""
         }}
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
        width: "100%",
        height: "100vh",
        py: "32px",
      }}
    >
      <Stack>
        <Typography sx={{ direction: "rtl", my: "10px" }}>
          {new Date().toLocaleDateString()}
        </Typography>
      </Stack>
      <Divider sx={{ bgcolor: "gray" }} />
      <Stack>{showItems}</Stack>
    </Stack>
  );
}
