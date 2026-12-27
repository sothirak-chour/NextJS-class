
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "@/components/ui/toast";
import { useRouter } from "next/navigation";

type LoginType = {
  email: string;
  password: string;
};

export default function LoginAuthForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginType>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onHandleLogin = async (data: LoginType) => {
    try {
      setServerError(null);

      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        const errorMessage =
          result?.message || "Incorrect email or password";

        setServerError(errorMessage);

        toast.add({
          type: "error",
          description: errorMessage,
        });

        return;
      }

      toast.add({
        type: "success",
        description: "You have logged in successfully!",
      });


      router.push("/dashboard");
      

    } catch (error) {
      console.error("Login error:", error);

      const errorMessage =
        "Something went wrong. Please try again.";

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
            Login Form
          </h2>

          <p style={{ fontSize: "13px", color: "#71717a" }}>
            Enter your email below to login to your account
          </p>
        </div>

        {/* Form */}
        <form
          noValidate
          onSubmit={handleSubmit(onHandleLogin)}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          {/* Email */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "6px",
            }}
          >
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
              placeholder="example@gmail.com"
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
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "6px",
            }}
          >
            <label
              htmlFor="pwd"
              style={{
                fontSize: "13px",
                fontWeight: 500,
                color: "#09090b",
              }}
            >
              Password
            </label>

            <input
              id="pwd"
              type="password"
              placeholder="Enter your password"
              autoComplete="current-password"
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
            {isSubmitting ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}
