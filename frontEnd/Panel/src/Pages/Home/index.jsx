import { Button, Stack, Typography } from "@mui/material";
import React from "react";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import CategoryIcon from "@mui/icons-material/Category";
import InventoryIcon from "@mui/icons-material/Inventory";
import ChatIcon from "@mui/icons-material/Chat";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { clearUser } from "../../Store/Slices/userSlice";

export default function Home() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const menuItems = [
    { icon: PeopleAltIcon, name: "کاربر ها", path: "/users" },
    { icon: CategoryIcon, name: "دسته بندی ها", path: "/categories" },
    { icon: InventoryIcon, name: "پست ها", path: "/posts" },
    { icon: ChatIcon, name: "نظرات ", path: "/comments" },
  ];

  const showItems = menuItems?.map((e, index) => {
    const Icon = e?.icon;
    return (
      <Button
        variant="outlined"
        onClick={() => navigate(e?.path)}
        sx={{
          display: "flex",
          flexDirection: "row-reverse",
          gap: "12px",
          justifyContent: "space-between",
          py: "8px",
          my: "2px",
          cursor: "pointer",
        }}
      >
        <Typography>{e?.name}</Typography>
        <Icon />
      </Button>
    );
  });

  return (
    <Stack
      sx={{
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        height: "100vh",
      }}
    >
      <Typography color="primary" variant="h4">
        ادمین عزیز خوش آمدید
      </Typography>
      <Stack direction={"row"} sx={{ direction: "row", gap: "24px", my: "3rem" }}>
        {showItems}
      </Stack>
      <Stack
        direction={"row-reverse"}
        sx={{
          alignItems: "center",
          gap: "2rem",
        }}
      >
        <Button
          onClick={() => {
            dispatch(clearUser());
            navigate("/login");
          }}
          color="error"
          variant="contained"
        >
          خروج
        </Button>{" "}
        <Typography>کلیک کن برو بیرون</Typography>
      </Stack>
    </Stack>
  );
}
