import { Button } from "@/components/ui/button";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const NotFound = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [attempt, setAttempt] = useState("");

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
    setAttempt(location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="max-w-2xl w-full bg-white border border-slate-200 rounded-xl shadow-md p-6 sm:p-10 flex items-start gap-6">
        <div className="flex-1">
          <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900">
            Page not found
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            The page you tried to access{" "}
            <span className="font-mono text-sm text-slate-700 px-2 py-1 bg-slate-100 rounded">
              {attempt}
            </span>{" "}
            doesn't exist. You can return home or go back to the previous page.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              onClick={() => navigate("/login")}
              className="cursor-pointer"
            >
              Return home
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate(-1)}
              className="cursor-pointer"
            >
              Go back
            </Button>
          </div>

          <p className="mt-4 text-xs text-slate-400">
            Tip: Check the URL for typos or use the navigation to find the page
            you need.
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
