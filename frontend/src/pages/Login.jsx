import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import Field from "../components/Field";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setBusy(true); setError("");
    try {
      await login(form.email, form.password);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.message);  // form keeps what the user typed
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Log in to continue planning your trip."
      footer={<>New here? <Link to="/register" className="font-bold text-ocean underline">Create an account</Link></>}>
      <form onSubmit={submit} className="space-y-4" noValidate>
        {error && <div role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-alert">{error}</div>}
        <Field label="Email" type="email" autoComplete="email" value={form.email} onChange={set("email")} required />
        <Field label="Password" type="password" autoComplete="current-password" value={form.password} onChange={set("password")} required />
        <button className="btn" disabled={busy}>{busy ? "Logging in..." : "Log in"}</button>
      </form>
    </AuthLayout>
  );
}
