import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="max-w-2xl w-full bg-white border border-slate-200 rounded-xl shadow-md p-6 sm:p-10 flex items-start gap-6">
        <div className="flex-1">
          <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900">
            Access not allowed
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            You need to sign in with the correct account to access this page.
            Please sign in, or contact an administrator if you believe this is
            an error.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              onClick={() => navigate("/login")}
              className="cursor-pointer"
            >
              Return to login
            </Button>
          </div>

          <p className="mt-4 text-xs text-slate-400">
            Note: If you were redirected here after trying to access a protected
            route, signing in with an authorized account will restore access.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;
