import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { verifyEmailApi } from "../api/postApi";


const VerifyEmail = () => {
    const { token } = useParams<{ token: string }>();
    let navigate = useNavigate()
    console.log(token);
    console.log(useParams());
    useEffect(() => {
        if (token) {
            verifyEmailApi(token);
            setTimeout(() => {
                alert("Email verified successfully");
            }, 1000);
            setTimeout(() => {
                navigate("auth/clientlogin")
            }, 1500);
        }
        else {
            alert("Invalid token");
        }
    }, [token])
    return (
        <div className="h-[500px] flex items-center justify-center bg-gray-100 px-4">
            <div className="bg-white max-w-md w-full rounded-2xl shadow-lg p-8 text-center">
                {/* Icon */}
                <div className="flex justify-center mb-4">
                    <div className="h-14 w-14 rounded-full bg-green-100 flex items-center justify-center">
                        <svg
                            className="h-7 w-7 text-green-600"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M5 13l4 4L19 7"
                            />
                        </svg>
                    </div>
                </div>

                {/* Title */}
                <h1 className="text-2xl font-semibold text-gray-800">
                    Email Verified
                </h1>

                {/* Message */}
                <p className="text-gray-600 mt-3">
                    Your email address has been successfully verified.
                </p>

                <p className="text-gray-500 text-sm mt-1">
                    You can now log in to your account.
                </p>

                {/* Button */}
                <a
                    href="/login"
                    className="inline-block mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg transition"
                >
                    Go to Login
                </a>
            </div>
        </div>
    );
};

export default VerifyEmail;
