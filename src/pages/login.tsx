
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Eye, EyeOff } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const mode = React.useMemo<"login" | "register">(() => {
    return location.pathname === "/register" ? "register" : "login";
  }, [location.pathname]);

  const [loginUsername, setLoginUsername] = React.useState("");
  const [loginPassword, setLoginPassword] = React.useState("");
  const [registerUsername, setRegisterUsername] = React.useState("");
  const [registerPassword, setRegisterPassword] = React.useState("");
  const [registerConfirmPassword, setRegisterConfirmPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);

  React.useEffect(() => {
    // Reset the shared password visibility when switching tabs.
    setShowPassword(false);
  }, [mode]);

  const goLogin = () => navigate("/login");
  const goRegister = () => navigate("/register");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (mode === "login") {
      console.log("Login attempted with:", {
        username: loginUsername,
        password: loginPassword,
      });
      return;
    }

    console.log("Register attempted with:", {
      username: registerUsername,
      password: registerPassword,
      confirmPassword: registerConfirmPassword,
    });
    // Placeholder: after "register", bounce back to login.
    goLogin();
  };

  return (
    <div className="min-h-screen bg-[#1f2a37] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-[640px]">
        <div className="grid grid-cols-2 border-b border-white/10 mb-10">
          <button
            type="button"
            onClick={goLogin}
            className={cn(
              "py-5 text-center font-medium transition-colors",
              mode === "login" ? "text-emerald-400 border-b-2 border-emerald-400" : "text-slate-400 hover:text-slate-200"
            )}
            aria-selected={mode === "login"}
          >
            Login
          </button>
          <button
            type="button"
            onClick={goRegister}
            className={cn(
              "py-5 text-center font-medium transition-colors",
              mode === "register"
                ? "text-emerald-400 border-b-2 border-emerald-400"
                : "text-slate-400 hover:text-slate-200"
            )}
            aria-selected={mode === "register"}
          >
            Register
          </button>
        </div>

        <h1 className="text-center text-4xl font-bold tracking-tight text-white mb-10">
          {mode === "login" ? "Welcome Back!" : "Create Account"}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-slate-200 mb-2">
              Username
            </label>
            <Input
              id="username"
              type="text"
              placeholder="Enter your username"
              value={mode === "login" ? loginUsername : registerUsername}
              onChange={(e) =>
                mode === "login" ? setLoginUsername(e.target.value) : setRegisterUsername(e.target.value)
              }
              className="h-12 bg-white/10 border-white/10 text-white placeholder:text-slate-400 focus-visible:ring-emerald-400"
              autoComplete={mode === "login" ? "username" : "username"}
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-slate-200 mb-2">
              Password
            </label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={mode === "login" ? loginPassword : registerPassword}
                onChange={(e) =>
                  mode === "login" ? setLoginPassword(e.target.value) : setRegisterPassword(e.target.value)
                }
                className="h-12 bg-white/10 border-white/10 text-white placeholder:text-slate-400 pr-12 focus-visible:ring-emerald-400"
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-300 hover:text-white transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {mode === "register" && (
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-200 mb-2">
                Confirm Password
              </label>
              <Input
                id="confirmPassword"
                type={showPassword ? "text" : "password"}
                placeholder="Confirm your password"
                value={registerConfirmPassword}
                onChange={(e) => setRegisterConfirmPassword(e.target.value)}
                className="h-12 bg-white/10 border-white/10 text-white placeholder:text-slate-400 focus-visible:ring-emerald-400"
                autoComplete="new-password"
                required
              />
            </div>
          )}

          <Button
            type="submit"
            className="w-full h-14 rounded-lg text-lg font-semibold bg-emerald-400 hover:bg-emerald-500 text-slate-950"
          >
            {mode === "login" ? "Login" : "Register"}
          </Button>

          <div className="text-center text-sm text-slate-300 pt-2">
            {mode === "login" ? (
              <span>
                Don't have an account?{" "}
                <button type="button" onClick={goRegister} className="text-emerald-400 hover:text-emerald-300">
                  Register
                </button>
              </span>
            ) : (
              <span>
                Already have an account?{" "}
                <button type="button" onClick={goLogin} className="text-emerald-400 hover:text-emerald-300">
                  Login
                </button>
              </span>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
