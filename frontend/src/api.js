const BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

// credentials: "include" sends the httpOnly login cookie with every request
export async function api(path, { method = "GET", body } = {}) {
  let res;
  try {
    res = await fetch(BASE + path, {
      method,
      credentials: "include",
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw { message: "Cannot reach the server. Check your internet and try again.", fields: {} };
  }
  if (res.status === 204) return null;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw { message: toMessage(data), fields: toFieldErrors(data) };
  return data;
}

// FastAPI sends 422 errors as a list; turn them into {fieldName: "plain message"}
function toFieldErrors(data) {
  const out = {};
  if (Array.isArray(data.detail)) {
    for (const e of data.detail) {
      const field = e.loc?.[e.loc.length - 1];
      out[field] = (e.msg || "Invalid value").replace(/^Value error, /, "");
    }
  }
  return out;
}
function toMessage(data) {
  if (typeof data.detail === "string") return data.detail;
  if (Array.isArray(data.detail)) return "Please fix the highlighted fields.";
  if (data.error) return "Too many attempts. Please wait a minute and try again.";
  return "Something went wrong. Please try again.";
}
