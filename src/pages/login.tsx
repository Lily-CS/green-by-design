
import * as React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link, Navigate, useLocation } from "react-router-dom";

const Login = () => {
  const location = useLocation();
  const [redirectTo, setRedirectTo] = useState<string | null>(null);

  const mode = React.useMemo<"login" | "register">(() => {
    return location.pathname === "/register" ? "register" : "login";
  }, [location.pathname]);

  const [username, setUsername] = useState("");
  const [registerConfirmPassword, setRegisterConfirmPassword] = useState("");

  React.useEffect(() => {
    // Reset the shared password visibility when switching tabs.
  }, [mode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (mode === "login") {
      console.log("Login attempted with:", {
        username,
      });
      return;
    }

    console.log("Register attempted with:", {
      username,
      confirmPassword: registerConfirmPassword,
    });
    // Placeholder: after "register", bounce back to login.
    setRedirectTo("/login");
  };

  return (
    <>
      {redirectTo ? <Navigate to={redirectTo} replace /> : null}
      <form onSubmit={handleSubmit} className="login-form">
        <div className="login-field">
          <Input
            className="input-field"
            autoComplete={mode === "login" ? "username" : "username"}
            required
          />
        </div>

        {mode === "register" && (
          <div className="login-field">
            <label htmlFor="confirmPassword" className="input-label">
              Confirm Password
            </label>
            <Input
              id="confirmPassword"
              type="password"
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
    </>
  );
};

export default Login;
