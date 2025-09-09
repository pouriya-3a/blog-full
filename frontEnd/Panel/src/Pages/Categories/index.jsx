import {
  Button,
  IconButton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import Header from "../../Components/Header";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Categories() {
  const navigate = useNavigate();
  const [refetch, setRefetch] = useState(false);
  const [categories, setCategories] = useState([]);
  const token =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4YjMyYzc0NjJiMDQ0MWU2Mzc3YWVmMSIsInJvbGUiOiJhZG1pbiIsImlhdCI6MTc1NjcyNzc0M30.yu7ZxCTPXZuE6YYdaSu4ZMJeal5GjTjEL_gYuL5aV7U";

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(import.meta.env.VITE_API + "api/categories");
        const data = await res.json();
        setCategories(data);
      } catch (error) {
        console.log(error);
        setCategories([]);
      }
    })();
  }, [refetch]);

  const handleDelete = async (id) => {
    try {
      const res = await fetch(import.meta.env.VITE_API + `api/categories/${id}`, {
        method: "DELETE",
        headers: {
          authorization: `Bearer ${token}`,
        },
      });
      setRefetch(!refetch);
      toast.success("با موفقیت حذف شد")
    } catch (error) {
      console.log(error);
      toast.error("با موفقیت حذف نشد")
    }
  };

  const categoriesShow = categories?.data?.map((category, index) => {
    return (
      <TableRow key={category._id || index}>
        <TableCell align="center" sx={{ color: "black" }}>
          {index + 1}
        </TableCell>
        <TableCell align="center" sx={{ color: "black" }}>
          {category?.title}
        </TableCell>
        <TableCell align="center" sx={{ color: "black" }}>
          {new Date(category?.createdAt).toLocaleDateString("fa-IR")}
        </TableCell>
        <TableCell align="center" sx={{ color: "black" }}>
          <IconButton onClick={() => navigate("update/"+category?._id)} color="secondary">
            <EditIcon />
          </IconButton>
          <IconButton onClick={() => handleDelete(category?._id)} color="error">
            <DeleteIcon />
          </IconButton>
        </TableCell>
      </TableRow>
    );
  });

  return (
    <Stack>
      <Header text={"مشاهده دسته بندی ها"} />
      <Table sx={{ mx: "auto", width: "70%" }}>
        <TableHead>
          <TableRow>
            <TableCell align="center" sx={{ color: "blue" }}>
              شماره
            </TableCell>
            <TableCell align="center" sx={{ color: "blue" }}>
              نام دسته
            </TableCell>
            <TableCell align="center" sx={{ color: "blue" }}>
              زمان ساخت
            </TableCell>
            <TableCell align="center" sx={{ color: "blue" }}>
              عملیات
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {categoriesShow?.length > 0 ? (
            categoriesShow
          ) : (
            <TableRow>
              <TableCell colSpan={4} align="center" sx={{ color: "black" }}>
                هیچ دسته بندی یافت نشد
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <Button
        onClick={() => navigate("create")}
        color="secondary"
        variant="contained"
        sx={{
          width: "max-content",
          padding: "8px 16px",
          my: "2rem",
          mx: "auto",
        }}
      >
        ساختن دسته بندی جدید
      </Button>
    </Stack>
  );
}
