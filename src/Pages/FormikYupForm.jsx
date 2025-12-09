import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

function FormikYupForm() {
  const form = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      age: "",
    },

    validationSchema: Yup.object({
      fullName: Yup.string()
        .min(3, "Full Name must be at least 3 characters")
        .required("Full Name is required"),

      email: Yup.string()
        .email("Invalid email format")
        .required("Email is required"),

      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .matches(/\d/, "Password must include a number")
        .required("Password is required"),

      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords must match")
        .required("Confirm Password is required"),

      age: Yup.number()
        .nullable()
        .transform((value, originalValue) =>
          originalValue === "" ? null : value
        )
        .min(18, "Age must be at least 18"),
    }),

    validateOnChange : true,
    validateOnBlur: true,

    onSubmit: (values) => {
      alert("Form submitted successfully!");
      console.log(values);
    },
  });

  return (
    <div style={{ width: "350px", margin: "auto" }}>
      <h2>Registration Form</h2>

      <form onSubmit={form.handleSubmit}>
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={form.values.fullName}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
        />
        <p style={{ color: "red" }}>{form.errors.fullName}</p>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.values.email}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
        />
        <p style={{ color: "red" }}>{form.errors.email}</p>

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.values.password}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
        />
        <p style={{ color: "red" }}>{form.errors.password}</p>

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={form.values.confirmPassword}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
        />
        <p style={{ color: "red" }}>{form.errors.confirmPassword}</p>

        <input
          type="text"
          name="age"
          placeholder="Age (optional)"
          value={form.values.age}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
        />
        <p style={{ color: "red" }}>{form.errors.age}</p>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default FormikYupForm;
