import { useState } from "react";
import { useForm } from "react-hook-form";
import { Eye, EyeOff, Mail, Lock, User } from "lucide-react";
import { Link } from "react-router-dom";
import type { RegisterForm } from "../types/registerTypes";
import { registerApi } from "../api/postApi";
import { Button } from "@mui/material";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);

  const { register, handleSubmit, watch, reset, formState: { errors, isSubmitting }, } = useForm<RegisterForm>();

  const password = watch("userPassword");

  const onSubmit = async (data: RegisterForm) => {
    try {
      console.log(data);
      await registerApi(data);
      alert("User registered successfully");
      reset();
    }
    catch (err) {
      console.log(err);
      alert("User registration failed");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-xl">

        <div className="mb-6 text-center">
          <h2 className="text-3xl font-bold text-gray-800">
            Create Account 🚀
          </h2>
          <p className="mt-2 text-gray-500">
            Join us and start your journey
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Full Name
            </label>
            <div className="relative">
              <User className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="John Doe"
                className="w-full rounded-md border px-10 py-2 focus:border-blue-500 focus:outline-none"
                {...register("userName", {
                  required: "Full name is required",
                  minLength: {
                    value: 3,
                    message: "Minimum 3 characters",
                  },
                })}
              />
            </div>
            {errors.userName && (
              <p className="mt-1 text-sm text-red-500">
                {errors.userName.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-md border px-10 py-2 focus:border-blue-500 focus:outline-none"
                {...register("userEmail", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Invalid email address",
                  },
                })}
              />
            </div>
            {errors.userEmail && (
              <p className="mt-1 text-sm text-red-500">
                {errors.userEmail.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Create password"
                className="w-full rounded-md border px-10 py-2 pr-10 focus:border-blue-500 focus:outline-none"
                {...register("userPassword", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "At least 6 characters",
                  },
                })}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-gray-500"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.userPassword && (
              <p className="mt-1 text-sm text-red-500">
                {errors.userPassword.message}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Confirm Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Re-enter password"
                className="w-full rounded-md border px-10 py-2 focus:border-blue-500 focus:outline-none"
                {...register("userConfirmPassword", {
                  required: "Confirm your password",
                  validate: (value) =>
                    value === password || "Passwords do not match",
                })}
              />
            </div>
            {errors.userConfirmPassword && (
              <p className="mt-1 text-sm text-red-500">
                {errors.userConfirmPassword.message}
              </p>
            )}
          </div>

          {/* Submit */}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="cursor-pointer w-full rounded-md bg-gradient-to-r from-blue-600 to-indigo-600 py-2 font-semibold text-white hover:opacity-90 disabled:opacity-50"
          >
            {isSubmitting ? "Creating Account..." : "Register"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account?
          <Link
            to={'auth/clientlogin'}
            className="ml-1 font-medium text-blue-600 hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
