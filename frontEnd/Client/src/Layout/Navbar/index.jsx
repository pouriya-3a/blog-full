import { AppBar, Button, IconButton, Stack, Toolbar, Typography } from "@mui/material";
import { Search, Menu } from "@mui/icons-material";
import React from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { clearUser } from "../../Store/Slices/userSlice";

export default function Navbar() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state?.userSliceReducer);
  const obj = ["category", "post", "home"];
  const show = obj.map((e) => {
    return (
      <Button
        variant="text"
        sx={{ gap: ".5rem" }}
        color="secondary"
        onClick={() => navigate(`/${e != "home" ? e : ""}`)}
      >
        {e}
      </Button>
    );
  });
  return (
    <AppBar position="static" color="default" elevation={1}>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          BlogSpace
        </Typography>
        <Stack sx={{ flexGrow: 1 }} direction={"row"}>
          {show}
        </Stack>
        <IconButton size="large" color="inherit">
          <Search />
        </IconButton>

        {token ? (
          <Button
            onClick={() => {
              dispatch(clearUser());
            }}
            color="error"
            variant="contained"
          >
            logout
          </Button>
        ) : (
          <Button onClick={() => navigate("/login")} color="inherit">
            login
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
}
