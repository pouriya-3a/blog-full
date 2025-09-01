import { IconButton, Stack, Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material";
import React, { useEffect, useState } from "react";
import Header from "../../Components/Header";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

export default function Users() {
  const [refetch, setRefetch] = useState(false);
  const [users, setUsers] = useState([]);
  const token =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4YjMyYzc0NjJiMDQ0MWU2Mzc3YWVmMSIsInJvbGUiOiJhZG1pbiIsImlhdCI6MTc1NjcyNzc0M30.yu7ZxCTPXZuE6YYdaSu4ZMJeal5GjTjEL_gYuL5aV7U";

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(import.meta.env.VITE_API + "api/users" , {
          method: "GET",
          headers: {
            authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        setUsers(data);
      } catch (error) {
        console.log(error);
        setUsers([]);
      }
    })();
  }, [refetch]);

  const usersShow = users?.data?.map((user, index) => {
    return (
      <TableRow key={user._id || index}>
        <TableCell align="center" sx={{ color: "black" }}>
          {index + 1}
        </TableCell>
        <TableCell align="center" sx={{ color: "black" }}>
          {user?.username}
        </TableCell>
        <TableCell align="center" sx={{ color: "black" }}>
          {user?.role === "admin" ? "ادمین" : "کاربر"}
        </TableCell>
        <TableCell align="center" sx={{ color: "black" }}>
          {new Date(user?.createdAt).toLocaleDateString("fa-IR")}
        </TableCell>
        <TableCell align="center" sx={{ color: "black" }}>
          <IconButton color="secondary">
            <EditIcon />
          </IconButton>
        </TableCell>
      </TableRow>
    );
  });
  return (
    <Stack>
      <Header text={"مشاهده پست ها"} />
      <Table sx={{ mx: "auto", width: "70%" }}>
        <TableHead>
          <TableRow>
            <TableCell align="center" sx={{ color: "blue" }}>
              شماره
            </TableCell>
            <TableCell align="center" sx={{ color: "blue" }}>
              نام
            </TableCell>
            <TableCell align="center" sx={{ color: "blue" }}>
              صمت
            </TableCell>
            <TableCell align="center" sx={{ color: "blue" }}>
              تاریخ عضویت
            </TableCell>
            <TableCell align="center" sx={{ color: "blue" }}>
              آپدیت
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {usersShow?.length > 0 ? (
            usersShow
          ) : (
            <TableRow>
              <TableCell colSpan={4} align="center" sx={{ color: "black" }}>
                هیچ کاربری یافت نشد
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </Stack>
  );
}
