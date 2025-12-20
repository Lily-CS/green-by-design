
import * as React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff } from "lucide-react";
import { Link, Navigate, useLocation } from "react-router-dom";
import "./login.css";

const Login = () => {
  const location = useLocation();
  const [redirectTo, setRedirectTo] = useState<string | null>(null);

  const mode = React.useMemo<"login" | "register">(() => {
    return location.pathname === "/register" ? "register" : "login";
  }, [location.pathname]);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [registerConfirmPassword, setRegisterConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  React.useEffect(() => {
    // Reset the shared password visibility when switching tabs.
    setShowPassword(false);
  }, [mode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (mode === "login") {
      console.log("Login attempted with:", {
        username,
        password,
      });
      return;
    }

    console.log("Register attempted with:", {
      username,
      password,
      confirmPassword: registerConfirmPassword,
    });
    // Placeholder: after "register", bounce back to login.
    setRedirectTo("/login");
  };

  return (
    <>
      {redirectTo ? <Navigate to={redirectTo} replace /> : null}
      <div className="login-container">
        <div className="login-box">
          <div className="login-tabs">
          <Link
            to="/login"
            className={mode === "login" ? "login-tab login-tab-active" : "login-tab"}
            aria-selected={mode === "login"}
          >
            Login
          </Link>
          <Link
            to="/register"
            className={mode === "register" ? "login-tab login-tab-active" : "login-tab"}
            aria-selected={mode === "register"}
          >
            Register
          </Link>
          </div>

          <h1 className="login-heading">{mode === "login" ? "Welcome Back!" : "Create Account"}</h1>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="login-field">
              <label htmlFor="username" className="input-label">
              Username
            </label>
            <Input
              id="username"
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="input-field"
              autoComplete={mode === "login" ? "username" : "username"}
              required
            />
            </div>

            <div className="login-field">
              <label htmlFor="password" className="input-label">
              Password
            </label>
              <div className="password-wrapper">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field input-field-with-icon"
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="password-toggle"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            </div>

            {mode === "register" && (
              <div className="login-field">
                <label htmlFor="confirmPassword" className="input-label">
                Confirm Password
              </label>
              <Input
                id="confirmPassword"
                type={showPassword ? "text" : "password"}
                placeholder="Confirm your password"
                value={registerConfirmPassword}
                onChange={(e) => setRegisterConfirmPassword(e.target.value)}
                className="input-field"
                autoComplete="new-password"
                required
              />
              </div>
            )}

            <Button type="submit" className="login-button">
              {mode === "login" ? "Login" : "Register"}
            </Button>

            <div className="register-link">
              {mode === "login" ? (
                <p>
                Don't have an account?{" "}
                <Link to="/register" className="register-cta">
                  Register
                </Link>
                </p>
              ) : (
                <p>
                Already have an account?{" "}
                <Link to="/login" className="register-cta">
                  Login
                </Link>
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;
