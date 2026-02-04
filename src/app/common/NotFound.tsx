import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold text-red-600">404</h1>
      <p className="mt-2 text-lg">Page Not Found</p>
      <Link
        to="/"
        className="mt-4 text-blue-600 underline"
      >
        Go Home
      </Link>
    </div>
  );
};

export default NotFound;
