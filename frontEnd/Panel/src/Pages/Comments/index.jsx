import { IconButton, Stack, Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material";
import React, { useEffect, useState } from "react";
import Header from "../../Components/Header";
import EditIcon from "@mui/icons-material/Edit";
import { useSelector } from "react-redux";

export default function Comments() {
  const [refetch, setRefetch] = useState(false);
  const [comments, setComments] = useState([]);
  const { token } = useSelector((state) => state.userSliceReducer);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(import.meta.env.VITE_API + "api/comments", {
          method: "GET",
          headers: {
            authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        setComments(data);
      } catch (error) {
        console.log(error);
        setComments([]);
      }
    })();
  }, [refetch]);

  const commentsShow = comments?.data?.map((comment, index) => {
    return (
      <TableRow key={comment._id || index}>
        <TableCell align="center" sx={{ color: "black" }}>
          {index + 1}
        </TableCell>
        <TableCell align="center" sx={{ color: "black" }}>
          {comment?.userId}
        </TableCell>
        <TableCell align="center" sx={{ color: "black" }}>
          {comment?.content}
        </TableCell>
        <TableCell align="center" sx={{ color: "black" }}>
          {new Date(comment?.createdAt).toLocaleDateString("fa-IR")}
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
              نام کاربر
            </TableCell>
            <TableCell align="center" sx={{ color: "blue" }}>
              محتوا
            </TableCell>
            <TableCell align="center" sx={{ color: "blue" }}>
              تاریخ عضویت
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {commentsShow?.length > 0 ? (
            commentsShow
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
