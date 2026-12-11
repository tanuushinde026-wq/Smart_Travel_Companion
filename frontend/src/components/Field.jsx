export default function Field({ label, error, ...props }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-bold">{label}</span>
      <input className={`input ${error ? "input-error" : ""}`} aria-invalid={!!error} {...props} />
      {error && <span className="mt-1 block text-sm text-alert">{error}</span>}
    </label>
  );
}
