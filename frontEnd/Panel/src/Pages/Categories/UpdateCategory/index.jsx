import React, { useState, useEffect } from "react";
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Alert,
  CircularProgress,
  Fade,
  Stack,
} from "@mui/material";
import { Edit as EditIcon } from "@mui/icons-material";
import { useFormik } from "formik";
import * as Yup from "yup";
import Header from "../../../Components/Header";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";

const UpdateCategory = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const token = useSelector((state) => state.userSliceReducer.token);
  const { id } = useParams();

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const res = await fetch(import.meta.env.VITE_API + `api/categories/${id}`);
        const data = await res.json();
        console.log(data);
        formik.setValues((values) => ({ ...values, title: data?.data?.title }));
      } catch (error) {
        toast.error("مشکلی در خواندن اطلاعات پیش آمد");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const validationSchema = Yup.object({
    title: Yup.string()
      .required("Category title is required")
      .min(3, "Title must be at least 3 characters")
      .max(50, "Title must be less than 50 characters"),
  });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      title: "",
      icon: "",
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setLoading(true);

      try {
        const res = await fetch(`${import.meta.env.VITE_API}api/categories/${id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(values),
        });

        const data = await res.json();
        navigate("/categories");
        toast.success("با موفقیت تغییر کرد");
      } catch (error) {
        console.error("Error creating post:", error);
      } finally {
        setLoading(false);
        setSubmitting(false);
      }
    },
  });
  console.log(formik.values);
  return (
    <Stack>
      <Header text={"بروزرسانی دسته بندی"} />

      <form
        style={{
          padding: "10px 20%",
        }}
        onSubmit={formik.handleSubmit}
      >
        <Typography color="primary">نام دسته بندی</Typography>
        <TextField
          fullWidth
          id="title"
          name="title"
          value={formik.values.title}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.title && Boolean(formik.errors.title)}
          helperText={formik.touched.title && formik.errors.title}
          margin="normal"
          variant="outlined"
          disabled={loading}
        />

        <Box sx={{ position: "relative", mt: 3 }}>
          <Button
            color="primary"
            variant="contained"
            type="submit"
            disabled={loading || !formik.isValid}
            fullWidth
            size="large"
          >
            Update Category
          </Button>
          {loading && (
            <CircularProgress
              size={24}
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                marginTop: "-12px",
                marginLeft: "-12px",
              }}
            />
          )}
        </Box>
      </form>
    </Stack>
  );
};

export default UpdateCategory;
