import { Button, IconButton, Stack, Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material";
import React, { useEffect, useState } from "react";
import Header from "../../Components/Header";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom";

export default function Posts() {
  const navigate = useNavigate()
  const [refetch, setRefetch] = useState(false);
  const [posts, setPosts] = useState([]);
  const token =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4YjMyYzc0NjJiMDQ0MWU2Mzc3YWVmMSIsInJvbGUiOiJhZG1pbiIsImlhdCI6MTc1NjcyNzc0M30.yu7ZxCTPXZuE6YYdaSu4ZMJeal5GjTjEL_gYuL5aV7U";
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(import.meta.env.VITE_API + "api/posts");
        const data = await res.json();
        setPosts(data);
      } catch (error) {
        console.log(error);
        setPosts([]);
      }
    })();
  }, [refetch]);

  const handleDelete = async (code) => {
    try {
      const res = await fetch(import.meta.env.VITE_API + `api/posts/${code}`, {
        method: "DELETE",
        headers: {
          authorization: `Brear ${token}`,
        },
      });
      setRefetch(!refetch);
    } catch (error) {
      console.log(error);
    }
  };

  const postsShow = posts?.data?.map((e, index) => {
    return (
      <TableRow key={index}>
        <TableCell align="center" sx={{ color: "black" }}>
          {index + 1}
        </TableCell>
        <TableCell align="center" sx={{ color: "black" }}>
          {e?.title}
        </TableCell>
        <TableCell align="center" sx={{ color: "black" }}>
          {e?.description?.split("").slice(0 , 30).join("") + "..."}
        </TableCell>
        <TableCell align="center" sx={{ color: "black" }}>
          <IconButton onClick={() => navigate("update/" + e?._id)} color="secondary">
            <EditIcon />
          </IconButton>
          <IconButton onClick={() => handleDelete(e?._id)} color="error">
            <DeleteIcon />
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
              توضیحات
            </TableCell>
            <TableCell align="center" sx={{ color: "blue" }}>
              عملیات
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {postsShow?.length > 0 ? (
            postsShow
          ) : (
            <TableRow>
              <TableCell colSpan={4} align="center" sx={{ color: "black" }}>
                هیچ پستی یافت نشد
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <Button
      onClick={() => navigate("/posts/create")}
        color="secondary"
        variant="contained"
        sx={{
          width: "max-content",
          padding: "8px 16px",
          my: "2rem",
          mx: "auto",
        }}
      >
        ساختن پست جدید
      </Button>
    </Stack>
  );
}
