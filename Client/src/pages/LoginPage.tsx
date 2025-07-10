import { User, Lock, EyeOff, Eye, Loader2 } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { useAuthStore } from "../store/useAuthStore";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const { login, isLoggingIn } = useAuthStore();

  const validateForm = () => {
    const { password } = formData;
    if (!password.trim()) return toast.error("Password is required"), false;
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted");
    const success = validateForm();
    if (success) {
      login(formData);}
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center p-6">
      {/* Shadowed card for the login page */}
      <div className="bg-gray-50 shadow-lg rounded-lg p-8 max-w-md w-full">
        <div>
          <h1 className="text-4xl font-bold mb-4 text-center">
            My Product Catalog
          </h1>
        </div>
        <div className="">
          <p className="text-base-content/60 text-center mb-8">
            Sign in to your account to continue
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 flex flex-col">
          <div className="form-control">
            <label className="label" htmlFor="username">
              <span className="label-text font-medium mb-1">Username</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center z-10">
                <User className="size-5 text-base-content/40" />
              </div>
              <input
                type="text"
                id="username"
                value={formData.username}
                className="input input-bordered w-full pl-10"
                placeholder="you@example.com"
                onChange={(e) =>
                  setFormData({ ...formData, username: e.target.value.trim() })
                }
              />
            </div>
          </div>
          <div className="form-control">
            <label className="label" htmlFor="Password">
              <span className="label-text font-medium mb-1">Password</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center z-10">
                <Lock className="size-5 text-base-content/40" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                id="Password"
                value={formData.password}
                className="input input-bordered w-full pl-10"
                placeholder="*******"
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="size-5 text-base-content/40" />
                ) : (
                  <Eye className="size-5 text-base-content/40" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className={`btn btn-primary w-full self-center mt-2`}
            disabled={isLoggingIn}
          >
            {isLoggingIn ? (
              <div className="flex items-center justify-center w-full">
                <Loader2 className="animate-spin size-5" />
                <span className="ml-2">Signing In...</span>
              </div>
            ) : (
              "Sign In"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
