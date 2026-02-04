import { useState } from "react";
import { useForm } from "react-hook-form";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import type { LoginForm } from "../types/registerTypes";
import { loginApi } from "../api/postApi";
import { useNavigate } from "react-router-dom";
import Button from "./Button";
import { useDispatch } from "react-redux";
import { setLogin } from "../redux/slice/loginSlice";

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);
    let navigate = useNavigate();
    let dispatch = useDispatch()
    const { register, handleSubmit, formState: { errors, isSubmitting }, } = useForm<LoginForm>();

    const onSubmit = async (data: LoginForm) => {
        try {
            const response = await loginApi(data);
            alert("Login Success");
            dispatch(setLogin({
                userName: response.data.name as string,
                userEmail: response.data.email as string,
                token: response.data.token as string
            }));
            setTimeout(() => {
                navigate("/");
            }, 1000);
        }
        catch (error) {
            console.error("Login Error:", error);
        }

    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
            <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">

                {/* Title */}
                <h2 className="mb-2 text-center text-2xl font-bold text-gray-800">
                    Welcome Back
                </h2>
                <p className="mb-6 text-center text-gray-500">
                    Login to your account
                </p>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

                    {/* Email */}
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Email
                        </label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-3 text-gray-400 cursor-pointer" size={18} />
                            <input
                                type="email"
                                placeholder="Enter your email"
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

                    {/* Password */}
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Password
                        </label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                className="w-full rounded-md border px-10 py-2 pr-10 focus:border-blue-500 focus:outline-none"
                                {...register("userPassword", {
                                    required: "Password is required",
                                    minLength: {
                                        value: 6,
                                        message: "Password must be at least 6 characters",
                                    },
                                })}
                            />

                            {/* Show / Hide Password */}
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-2.5 text-gray-500 hover:text-gray-700"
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

                    {/* Forgot Password */}
                    <div className="flex justify-end">
                        <a
                            href="/auth/forgot-password"
                            className="text-sm text-blue-600 hover:underline"
                        >
                            Forgot password?
                        </a>
                    </div>

                    {/* Submit */}
                    <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="cursor-pointer w-full rounded-md bg-blue-600 py-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                    >
                        {isSubmitting ? "Logging in..." : "Login"}
                    </Button>
                </form>

                {/* Register */}
                <p className="mt-6 text-center text-sm text-gray-600">
                    Don’t have an account?
                    <Link
                        to={'/auth/register'}
                        className="ml-1 text-blue-600 hover:underline"
                    >
                        Register
                    </Link>
                </p>
            </div>
        </div>
    );
}
