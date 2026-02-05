import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const adminLoginSchema = z.object({
    adminLogin: z
        .string()
        .min(3, "Admin username must be at least 3 characters"),
    password: z
        .string()
        .min(6, "Password must be at least 6 characters"),
});

type AdminLoginForm = z.infer<typeof adminLoginSchema>;

export default function AdminLogin() {
    const [showPassword, setShowPassword] = useState(false);

    const { register, handleSubmit, formState: { errors, isSubmitting }, } = useForm<AdminLoginForm>({
        resolver: zodResolver(adminLoginSchema),
    });

    const onSubmit = (data: AdminLoginForm) => {
        console.log("Admin Login Data:", data);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-indigo-700 px-4">
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 sm:p-8"
            >
                {/* Header */}
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-800">Admin Login</h2>
                    <p className="text-gray-500 text-sm mt-1">
                        Sign in to manage the dashboard
                    </p>
                </div>

                {/* Admin Login */}
                <div className="mb-5">
                    <label className="block mb-1 text-sm font-medium text-gray-700">
                        Admin Username
                    </label>
                    <input
                        type="text"
                        {...register("adminLogin")}
                        placeholder="admin@example"
                        className={`w-full rounded-lg border px-4 py-2.5 text-sm focus:outline-none focus:ring-2
              ${errors.adminLogin
                                ? "border-red-500 focus:ring-red-300"
                                : "border-gray-300 focus:ring-blue-400"
                            }`}
                    />
                    {errors.adminLogin && (
                        <p className="text-red-500 text-xs mt-1">
                            {errors.adminLogin.message}
                        </p>
                    )}
                </div>

                {/* Password with View Button */}
                <div className="mb-6">
                    <label className="block mb-1 text-sm font-medium text-gray-700">
                        Password
                    </label>

                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            {...register("password")}
                            placeholder="••••••••"
                            className={`w-full rounded-lg border px-4 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2
                ${errors.password
                                    ? "border-red-500 focus:ring-red-300"
                                    : "border-gray-300 focus:ring-blue-400"
                                }`}
                        />

                        {/* Eye Button */}
                        <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
                            aria-label={showPassword ? "Hide password" : "Show password"}
                        >
                            {showPassword ? "🙈" : "👁️"}
                        </button>
                    </div>

                    {errors.password && (
                        <p className="text-red-500 text-xs mt-1">
                            {errors.password.message}
                        </p>
                    )}
                </div>

                {/* Button */}
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="cursor-pointer w-full rounded-lg bg-blue-600 py-2.5 text-white font-semibold
                     hover:bg-blue-700 transition
                     focus:outline-none focus:ring-4 focus:ring-blue-300
                     disabled:opacity-50"
                >
                    {isSubmitting ? "Signing in..." : "Login"}
                </button>

                {/* Footer */}
                <p className="text-center text-xs text-gray-500 mt-6">
                    © {new Date().getFullYear()} Admin Panel
                </p>
            </form>
        </div>
    );
}
