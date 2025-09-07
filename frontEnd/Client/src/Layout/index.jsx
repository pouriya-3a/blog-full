import { Stack } from "@mui/material";
import React from "react";
import { Outlet } from "react-router-dom";
import SideBar from "./SideBar";

export default function Layout() {
  return (
    <Stack direction={"row-reverse"}>
      <Stack width={"20%"}>
        <SideBar />
      </Stack>
      <Stack  sx={{direction:"rtl"}} width={"80%"}>
        <Outlet />
      </Stack>
    </Stack>
  );
}
