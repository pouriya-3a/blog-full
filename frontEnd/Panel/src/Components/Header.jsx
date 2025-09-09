import { Stack, Typography, Button } from "@mui/material";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { clearUser } from "../Store/Slices/userSlice";

export default function Header({ text }) {
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.userSliceReducer);
  console.log(token);
  const navigate = useNavigate();
  return (
    <Stack direction={"row"} m={"3rem"} justifyContent={"space-between"} px={"2rem"}>
      <Typography sx={{ fontWeight: "bold" }} variant="h6" color="secondary">
        {text}
      </Typography>
      <Stack direction={"row"} gap={".5rem"}>
        <Button onClick={() => navigate("/")} color="secondary" variant={"outlined"} sx={{}}>
          خانه
        </Button>
        <Button
          onClick={
            token
              ? () => {
                  dispatch(clearUser());
                  navigate("/login");
                }
              : () => navigate("/login")
          }
          color="error"
          variant={"contained"}
          sx={{}}
        >
          {token ? "خروج" : "ورود"}
        </Button>
      </Stack>
    </Stack>
  );
}
