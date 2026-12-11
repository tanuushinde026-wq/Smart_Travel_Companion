import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import Field from "../components/Field";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setBusy(true); setError(""); setErrors({});
    try {
      await register(form.name, form.email, form.password);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.message);
      setErrors(err.fields || {});  // shown next to each field
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthLayout title="Start your journey" subtitle="Create an account in less than a minute."
      footer={<>Already registered? <Link to="/login" className="font-bold text-ocean underline">Log in</Link></>}>
      <form onSubmit={submit} className="space-y-4" noValidate>
        {error && <div role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-alert">{error}</div>}
        <Field label="Full name" autoComplete="name" value={form.name} onChange={set("name")} error={errors.name} required />
        <Field label="Email" type="email" autoComplete="email" value={form.email} onChange={set("email")} error={errors.email} required />
        <Field label="Password (8+ characters, with a letter and a number)" type="password" autoComplete="new-password" value={form.password} onChange={set("password")} error={errors.password} required />
        <button className="btn btn-sunset" disabled={busy}>{busy ? "Creating account..." : "Create account"}</button>
      </form>
    </AuthLayout>
  );
}
