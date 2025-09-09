  import { Button, Stack, TextField, Typography } from "@mui/material";
  import React from "react";
  import Header from "../../../Components/Header";
  import * as Yup from "yup";
  import { useFormik } from "formik";
  import { useNavigate } from "react-router-dom";
  import { useSelector } from "react-redux";

  export default function CreatCategory() {
    const navigate = useNavigate();
    const token = useSelector(state => state.userSliceReducer.token)

    const validationSchema = Yup.object({
      title: Yup.string()
        .required("Title is required")
        .min(3, "Title must be at least 3 characters")
        .max(100, "Title must be less than 100 characters"),
    });
    const formik = useFormik({
      initialValues: {
        title: "",
        icon: "sample",
      },
      validationSchema,
      onSubmit: async (values, { setSubmitting }) => {
        try {
          const res = await fetch(`${import.meta.env.VITE_API}api/categories`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(values),
          });

          const data = await res.json();
          setSubmitting(false);
          navigate("/categories");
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
            <Typography color="primary">عنوان دسته بندی</Typography>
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

          <Button
            type="submit"
            variant="outlined"
            sx={{ width: "max-content", mx: "auto" }}
            disabled={formik.isSubmitting}
          >
            {formik.isSubmitting ? "در حال ایجاد..." : "ساخت دسته بندی"}
          </Button>
        </Stack>
      </Stack>
    );
  }
