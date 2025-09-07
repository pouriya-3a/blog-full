import { Button, Stack, TextField, Typography } from "@mui/material";
import React from "react";
import Header from "../../../Components/Header";
import * as Yup from "yup";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";

export default function CreatPost() {
  const navigate = useNavigate();
  const token =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4YjMyYzc0NjJiMDQ0MWU2Mzc3YWVmMSIsInJvbGUiOiJhZG1pbiIsImlhdCI6MTc1NjcyNzc0M30.yu7ZxCTPXZuE6YYdaSu4ZMJeal5GjTjEL_gYuL5aV7U";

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
    initialValues: {
      title: "",
      description: "",
      categoryId: "",
      image : "sample test"
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API}api/posts`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(values),
        });

        const data = await res.json();
        setSubmitting(false);
        navigate("/posts");
      } catch (error) {
        console.error("Error creating post:", error);
        setSubmitting(false);
      }
    },
  });
  console.log(formik.values);

  return (
    <Stack>
      <Header text={"ساخت دسته بندی"} />
      <Stack onSubmit={formik.handleSubmit} sx={{ px: "20%" }} component={"form"} gap={3}>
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

        <Button
          type="submit"
          variant="outlined"
          sx={{ width: "max-content", mx: "auto" }}
          disabled={formik.isSubmitting}
        >
          {formik.isSubmitting ? "در حال ایجاد..." : "ساخت پست"}
        </Button>
      </Stack>
    </Stack>
  );
}
