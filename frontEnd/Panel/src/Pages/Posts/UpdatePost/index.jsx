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

const UpdatePost = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const token = useSelector((state) => state.userSliceReducer.token);
  const { id } = useParams();

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const res = await fetch(import.meta.env.VITE_API + `api/posts/${id}`);
        const data = await res.json();
        console.log(data);
        formik.setValues((values) => ({
          ...values,
          title: data?.data?.title,
          description: data?.data?.description,
          categoryId: data?.data?.categoryId,
        }));
      } catch (error) {
        toast.error("مشکلی در خواندن اطلاعات پیش آمد");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const validationSchema = Yup.object({
    title: Yup.string()
      .required("Title is required")
      .min(3, "Title must be at least 3 characters")
      .max(100, "Title must be less than 100 characters"),
    description: Yup.string()
      .required("description is required")
      .min(10, "description must be at least 10 characters")
      .max(500, "description must be less than 500 characters"),
  });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      title: "",
      description: "",
      categoryId: "",
      image: "sample test",
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setLoading(true);

      try {
        const res = await fetch(`${import.meta.env.VITE_API}api/posts/${id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(values),
        });

        const data = await res.json();
        if (res?.status == 200) {
          navigate("/posts");
          toast.success("با موفقیت تغییر کرد");
        } else {
          toast.error("در انتخاب داده ها دقت کنید");
        }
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
      <Header text={"بروزرسانی پست"} />

      <form
        style={{
          padding: "10px 20%",
        }}
        onSubmit={formik.handleSubmit}
      >
        <Stack sx={{ gap: ".5rem" }}>
          <Typography color="primary">عنوان پست</Typography>
          <TextField
            onBlur={formik.handleBlur}
            value={formik.values.title}
            name="title"
            onChange={formik.handleChange}
            color="primary"
            size="small"
            error={formik.touched.title && Boolean(formik.errors.title)}
            helperText={formik.touched.title && formik.errors.title}
            fullWidth
          />
        </Stack>

        <Stack sx={{ gap: ".5rem" }}>
          <Typography color="primary">توضیحات پست</Typography>
          <TextField
            onBlur={formik.handleBlur}
            value={formik.values.description}
            name="description"
            onChange={formik.handleChange}
            color="primary"
            multiline
            rows={4}
            error={formik.touched.description && Boolean(formik.errors.description)}
            helperText={formik.touched.description && formik.errors.description}
            fullWidth
          />
        </Stack>
        <Stack sx={{ gap: ".5rem" }}>
          <Typography color="primary">کد دسته بندی</Typography>
          <TextField
            onBlur={formik.handleBlur}
            value={formik.values.categoryId}
            name="categoryId"
            onChange={formik.handleChange}
            color="primary"
            multiline
            error={formik.touched.categoryId && Boolean(formik.errors.categoryId)}
            helperText={formik.touched.categoryId && formik.errors.categoryId}
            fullWidth
          />
        </Stack>
        <Box sx={{ position: "relative", mt: 3 }}>
          <Button
            color="primary"
            variant="contained"
            type="submit"
            disabled={loading || !formik.isValid}
            fullWidth
            size="large"
          >
            Update Post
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

export default UpdatePost;
