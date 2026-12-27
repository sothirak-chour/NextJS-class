
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "@/components/ui/toast";
import { useRouter } from "next/navigation";

type RegisterType = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export default function RegisterAuthForm() {
  const [serverError, setServerError] = useState<string | null>(null);

  const router = useRouter();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterType>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const password = watch("password");

  
const onHandleRegister = async (data: RegisterType) => {
  try {
    setServerError(null);

    const { confirmPassword, ...registerData } = data;

    const response = await fetch("/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(registerData),
    });

    const result = await response.json();

    if (!response.ok) {
      const errorMessage =
        result?.message || "Unable to create your account";

      setServerError(errorMessage);

      toast.add({
        type: "error",
        description: errorMessage,
      });

      return;
    }

    toast.add({
      type: "success",
      description: "Your account has been created successfully!",
    });

    router.push("/auth/login");

  } catch (error) {
    console.error("Register error:", error);

    const errorMessage =
      "Something went wrong. Please try again!";

    setServerError(errorMessage);

    toast.add({
      type: "error",
      description: errorMessage,
    });
  }
};


  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "75vh",
        width: "100%",
        padding: "32px 16px",
        fontStyle: "normal",
      }}
    >
      <div
        style={{
          width: "340px",
          maxWidth: "100%",
          padding: "24px",
          borderRadius: "12px",
          border: "1px solid #e4e4e7",
          backgroundColor: "#ffffff",
          boxShadow: "0 1px 2px rgba(0, 0, 0, 0.05)",
        }}
      >
        {/* Header */}
        <div style={{ marginBottom: "20px" }}>
          <h2
            style={{
              marginBottom: "6px",
              fontSize: "20px",
              fontWeight: 600,
              color: "#09090b",
            }}
          >
            Register Form
          </h2>

          <p style={{ fontSize: "13px", color: "#71717a" }}>
            Enter your information below to create an account
          </p>
        </div>

        {/* Form */}
        <form
          noValidate
          onSubmit={handleSubmit(onHandleRegister)}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          {/* Name */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label
              htmlFor="name"
              style={{
                fontSize: "13px",
                fontWeight: 500,
                color: "#09090b",
              }}
            >
              Full Name
            </label>

            <input
              id="name"
              type="text"
              placeholder="His Exellency Rak"
              autoComplete="name"
              aria-invalid={!!errors.name}
              style={{
                height: "36px",
                width: "100%",
                boxSizing: "border-box",
                borderRadius: "6px",
                border: errors.name
                  ? "1px solid #ef4444"
                  : "1px solid #e4e4e7",
                padding: "0 12px",
                fontSize: "14px",
              }}
              {...register("name", {
                required: "Name is required",
                minLength: {
                  value: 2,
                  message: "Name must be at least 2 characters",
                },
              })}
            />

            {errors.name && (
              <p style={{ fontSize: "12px", color: "#ef4444", margin: 0 }}>
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label
              htmlFor="email"
              style={{
                fontSize: "13px",
                fontWeight: 500,
                color: "#09090b",
              }}
            >
              Email
            </label>

            <input
              id="email"
              type="email"
              placeholder="hello@gmail.com"
              autoComplete="email"
              aria-invalid={!!errors.email}
              style={{
                height: "36px",
                width: "100%",
                boxSizing: "border-box",
                borderRadius: "6px",
                border: errors.email
                  ? "1px solid #ef4444"
                  : "1px solid #e4e4e7",
                padding: "0 12px",
                fontSize: "14px",
              }}
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invalid email address",
                },
              })}
            />

            {errors.email && (
              <p style={{ fontSize: "12px", color: "#ef4444", margin: 0 }}>
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label
              htmlFor="password"
              style={{
                fontSize: "13px",
                fontWeight: 500,
                color: "#09090b",
              }}
            >
              Password
            </label>

            <input
              id="password"
              type="password"
              placeholder="Create a password"
              autoComplete="new-password"
              aria-invalid={!!errors.password}
              style={{
                height: "36px",
                width: "100%",
                boxSizing: "border-box",
                borderRadius: "6px",
                border: errors.password
                  ? "1px solid #ef4444"
                  : "1px solid #e4e4e7",
                padding: "0 12px",
                fontSize: "14px",
              }}
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
            />

            {errors.password && (
              <p style={{ fontSize: "12px", color: "#ef4444", margin: 0 }}>
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label
              htmlFor="confirmPassword"
              style={{
                fontSize: "13px",
                fontWeight: 500,
                color: "#09090b",
              }}
            >
              Confirm Password
            </label>

            <input
              id="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              autoComplete="new-password"
              aria-invalid={!!errors.confirmPassword}
              style={{
                height: "36px",
                width: "100%",
                boxSizing: "border-box",
                borderRadius: "6px",
                border: errors.confirmPassword
                  ? "1px solid #ef4444"
                  : "1px solid #e4e4e7",
                padding: "0 12px",
                fontSize: "14px",
              }}
              {...register("confirmPassword", {
                required: "Please confirm your password",
                validate: (value) =>
                  value === password || "Passwords do not match",
              })}
            />

            {errors.confirmPassword && (
              <p style={{ fontSize: "12px", color: "#ef4444", margin: 0 }}>
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* API Error */}
          {serverError && (
            <p
              role="alert"
              style={{
                fontSize: "12px",
                color: "#ef4444",
                margin: 0,
              }}
            >
              {serverError}
            </p>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              marginTop: "4px",
              height: "36px",
              width: "100%",
              borderRadius: "6px",
              backgroundColor: "#18181b",
              color: "#fafafa",
              fontSize: "14px",
              fontWeight: 500,
              border: "none",
              cursor: isSubmitting ? "not-allowed" : "pointer",
              opacity: isSubmitting ? 0.7 : 1,
            }}
          >
            {isSubmitting ? "Creating account..." : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
}
