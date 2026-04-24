import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import Card from "../../components/ui/Card";
import { useAuth } from "../../context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  const from = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname || "/";

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    try {
      await login({ email, password });
      toast.success("Login successful");
      navigate(from, { replace: true });
    } catch (error: any) {
      toast.error(error.response?.data?.error || "Login failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card className="mx-auto max-w-md p-8 shadow-sm">
      <p className="text-sm font-semibold text-blue-600">Service Portal</p>
      <h1 className="mt-2 text-3xl font-bold text-slate-900">Login</h1>
      <p className="mt-3 text-sm text-slate-600">Sign in to manage services and requests.</p>
      <form className="mt-8 grid gap-4" onSubmit={handleSubmit}>
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Email"
          className="rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
          required
        />
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Password"
          className="rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
          required
        />
        <button
          type="submit"
          disabled={busy}
          className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700 disabled:opacity-60"
        >
          {busy ? "Signing in..." : "Login"}
        </button>
      </form>
      <p className="mt-6 text-sm text-slate-600">
        No account yet?{" "}
        <Link to="/register" className="font-medium text-blue-700">
          Register
        </Link>
      </p>
    </Card>
  );
}
