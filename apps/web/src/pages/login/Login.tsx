import React, { useState } from "react";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { loginRequest } from "../../api/auth.api";
import { ApiError } from "../../api/client";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../../store/auth.context";

export const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErr, setFieldErr] = useState<Record<string, string>>({});
  const [formErr, setFormErr] = useState("");

  const navigate = useNavigate();
  const { setAuth, user ,isLoading,setIsLoading} = useAuth();
  setIsLoading(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    setFormErr("");
    setFieldErr({});
    e.preventDefault();
    setIsLoading(true);
    try {
      const { accessToken, user } = await loginRequest({ username, password });
      setAuth(user, accessToken);
      navigate("/project", { replace: true });
    } catch (error) {
      setIsLoading(false);
      if (
        error instanceof ApiError &&
        error.fieldErrors &&
        Object.keys(error.fieldErrors).length > 0
      ) {
        setFieldErr(error.fieldErrors);
      } else if (error instanceof Error) {
        setFormErr(error.message);
      } else {
        setFormErr("Something went wrong while calling api :(");
      }
    } finally {
      setIsLoading(false);
    }
  }

  if (user) return <Navigate to="/project" replace />;

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-app px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-panel border border-line rounded-panel p-6 flex flex-col gap-4"
      >
        <div className="mb-1">
          <h2 className="text-2xl font-medium text-ink">Welcome Back</h2>
          <p className="text-xs text-ink-3 mt-1">
            Sign in to continue to your workspace
          </p>
        </div>

        <Input
          label="Username"
          type="text"
          name="username"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          err={fieldErr.username}
        />

        <Input
          label="Password"
          type="password"
          name="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          err={fieldErr.password}
        />
        {formErr && <p className="text-xs text-danger">{formErr}</p>}
        <Button
          variant="agent"
          size="md"
          type="submit"
          className="w-full mt-2"
          disabled={isLoading}
        >
          Sign In
        </Button>
      </form>
    </div>
  );
};
