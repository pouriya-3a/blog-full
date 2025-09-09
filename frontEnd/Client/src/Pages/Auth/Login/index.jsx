// components/LoginForm.jsx
import React from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Container,
  Paper,
  Alert,
  Stack,
  InputAdornment,
  IconButton,
  Divider,
  CircularProgress,
} from "@mui/material";
import { Visibility, VisibilityOff, Person, Lock } from "@mui/icons-material";
import { useFormik } from "formik";
import * as yup from "yup";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { updateUser } from "../../../Store/Slices/userSlice";
import { useNavigate } from "react-router-dom";

// Validation schema using Yup
const validationSchema = yup.object({
  username: yup
    .string()
    .min(3, "نام کاربری باید حداقل 3 کاراکتر باشد")
    .required("نام کاربری الزامی است"),
  password: yup
    .string()
    .min(6, "رمز عبور باید حداقل 6 کاراکتر باشد")
    .required("رمز عبور الزامی است"),
});

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const formik = useFormik({
    initialValues: {
      username: "",
      password: "",
    },
    validationSchema: validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      console.log("Login values:", values);
      try {
        // This is a mock API call - replace with your actual API
        const res = await fetch(import.meta.env.VITE_API + "api/auth", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(values),
        });

        const data = await res.json();

        if (data?.status == "fail") {
          return toast.error("نام کاربری یا رمز عبور نادرست است");
        }
        console.log(data);
        dispatch(updateUser({user : data?.data?.user , token : data?.data?.token}))
        toast.success("با موفقیت وارد شدید");
        navigate("/"); // Redirect to dashboard after login
      } catch (error) {
        console.error("Login error:", error);
        toast.error("مشکلی در ورود به سیستم پیش آمد");
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <Container component="main" maxWidth="xs" sx={{ direction: "rtl" }}>
      <Box
        sx={{
          marginTop: 8,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Paper
          elevation={8}
          sx={{
            padding: 4,
            width: "100%",
            borderRadius: 3,
            background: "linear-gradient(145deg, #f5f5f5, #fff)",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
          }}
        >
          <Typography
            sx={{
              fontWeight: "bold",
              textAlign: "center",
              color: "primary.main",
              mb: 2,
              fontSize: "1.8rem",
            }}
            component="h1"
            variant="h5"
          >
            ورود به حساب کاربری
          </Typography>

          <Typography
            sx={{
              textAlign: "center",
              color: "text.secondary",
              mb: 3,
            }}
            variant="body2"
          >
            لطفا اطلاعات حساب خود را وارد کنید
          </Typography>

          {/* Display success/error messages */}
          {formik.status?.success && (
            <Alert severity="success" sx={{ mb: 2 }}>
              {formik.status.success}
            </Alert>
          )}
          {formik.status?.error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {formik.status.error}
            </Alert>
          )}

          <Box component="form" onSubmit={formik.handleSubmit} sx={{ mt: 1 }}>
            <TextField
              margin="normal"
              required
              fullWidth
              id="username"
              label="نام کاربری"
              name="username"
              autoComplete="username"
              autoFocus
              value={formik.values.username}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.username && Boolean(formik.errors.username)}
              helperText={formik.touched.username && formik.errors.username}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Person color="primary" />
                  </InputAdornment>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  "&:hover fieldset": {
                    borderColor: "primary.main",
                  },
                },
              }}
            />

            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="رمز عبور"
              id="password"
              autoComplete="current-password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.password && Boolean(formik.errors.password)}
              helperText={formik.touched.password && formik.errors.password}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock color="primary" />
                  </InputAdornment>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  "&:hover fieldset": {
                    borderColor: "primary.main",
                  },
                },
              }}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{
                mt: 3,
                mb: 2,
                py: 1.5,
                borderRadius: 2,
                fontSize: "1.1rem",
                fontWeight: "bold",
                background: "linear-gradient(45deg, #1976d2, #2196f3)",
                boxShadow: "0 4px 8px rgba(25, 118, 210, 0.3)",
                "&:hover": {
                  background: "linear-gradient(45deg, #1565c0, #1976d2)",
                  boxShadow: "0 6px 12px rgba(25, 118, 210, 0.4)",
                },
              }}
              disabled={formik.isSubmitting}
            >
              {formik.isSubmitting ? "در حال ورود..." : "ورود"}
            </Button>

            <Divider sx={{ my: 2 }}>
              <Typography variant="body2" color="text.secondary">
                یا
              </Typography>
            </Divider>
          </Box>

          <Stack direction="row" justifyContent="center" spacing={2}>
            <Typography variant="body2" color="text.secondary">
              حساب کاربری ندارید؟
            </Typography>
            <Button
              variant="text"
              sx={{
                color: "primary.main",
                fontWeight: "bold",
                "&:hover": {
                  color: "primary.dark",
                  backgroundColor: "transparent",
                },
              }}
              onClick={() => navigate("/register")}
            >
              ثبت نام
            </Button>
          </Stack>
        </Paper>
      </Box>
    </Container>
  );
};

export default Login;
