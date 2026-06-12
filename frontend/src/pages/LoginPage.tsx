import { useState } from "react";
import { api } from "../api/client";
import { useAuthStore } from "../store/AuthStore";
import type { Role } from "../types/auth";
import { useNavigate } from "react-router-dom";
import { GraduationCap, Loader2, ShieldCheck, UserPlus } from "lucide-react";

const roles: Role[] = ["EMPLOYEE", "MANAGER", "HR", "ADMIN"];

export function LoginPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [role, setRole] = useState<Role>("EMPLOYEE");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const setAuth = useAuthStore((state) => state.setAuth);
  const navigate = useNavigate();

  async function handleLogin(event: React.FormEvent) {
    event.preventDefault();
    setMessage("");
    setIsSubmitting(true);

    try {
      const response =
        mode === "signup"
          ? await api.post("/auth/signup/employee", {
              fullName,
              email,
              password,
            })
          : await api.post("/auth/login", {
              email,
              password,
              role,
            });

      setAuth(response.data);

      if (response.data.role === "EMPLOYEE") navigate("/employee");
      if (response.data.role === "ADMIN") navigate("/admin");
      if (response.data.role === "HR") navigate("/hr");
      if (response.data.role === "MANAGER") navigate("/manager");
    } catch (error) {
      setMessage(
        mode === "signup"
          ? "Signup failed. Please check the details or use another email."
          : "Login failed. Please check your email, password, and role."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#f3f7fb] px-4 py-8">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-6xl items-center gap-6 lg:grid-cols-[1fr_440px]">
        <section className="hidden lg:block">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-md border border-cyan-200 bg-cyan-50 px-3 py-2 text-sm font-medium text-cyan-800">
              <GraduationCap size={18} />
              Context Learning Management System
            </div>

            <h1 className="mt-6 text-5xl font-semibold leading-tight text-slate-950">
              Learn, track, and complete training in one focused workspace.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
              Employees get course progress, due alerts, assigned modules, and
              learning material in a clean dashboard built for daily use.
            </p>

            <div className="mt-8 grid max-w-xl grid-cols-3 gap-3">
              {["Courses", "Reports", "Alerts"].map((item, index) => (
                <div
                  key={item}
                  className={`rounded-lg border p-4 shadow-sm ${
                    [
                      "border-blue-100 bg-blue-50 text-blue-800",
                      "border-emerald-100 bg-emerald-50 text-emerald-800",
                      "border-amber-100 bg-amber-50 text-amber-800",
                    ][index]
                  }`}
                >
                  <p className="text-sm font-semibold">{item}</p>
                  <p className="mt-1 text-xs opacity-80">Role based access</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      <form
        onSubmit={handleLogin}
          className="w-full rounded-lg border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60"
      >
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-slate-950">
                {mode === "login" ? "Welcome back" : "Employee signup"}
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                {mode === "login"
                  ? "Select your role and sign in."
                  : "Create an employee account and start learning."}
              </p>
            </div>
            <div className="rounded-lg bg-slate-950 p-3 text-white">
              {mode === "login" ? <ShieldCheck size={22} /> : <UserPlus size={22} />}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-2 rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => setMode("login")}
              className={`rounded-md px-3 py-2 text-sm font-medium ${
                mode === "login"
                  ? "bg-white text-slate-950 shadow-sm"
                  : "text-slate-500"
              }`}
            >
              Login
            </button>
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => {
                setMode("signup");
                setRole("EMPLOYEE");
              }}
              className={`rounded-md px-3 py-2 text-sm font-medium ${
                mode === "signup"
                  ? "bg-white text-slate-950 shadow-sm"
                  : "text-slate-500"
              }`}
            >
              Employee signup
            </button>
          </div>

          {mode === "login" && (
            <div className="mt-6 grid grid-cols-2 gap-2">
              {roles.map((item) => (
                <button
                  key={item}
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => setRole(item)}
                  className={`rounded-md border px-3 py-2 text-sm font-medium transition ${
                    role === item
                      ? "border-blue-600 bg-blue-50 text-blue-700"
                      : "border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          )}

          {mode === "signup" && (
            <>
              <label className="mt-5 block text-sm font-medium text-slate-700">
                Full name
              </label>
              <input
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                disabled={isSubmitting}
                required
              />
            </>
          )}

        <label className="mt-5 block text-sm font-medium text-slate-700">
          Email
        </label>
        <input
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          disabled={isSubmitting}
          type="email"
          required
        />

        <label className="mt-4 block text-sm font-medium text-slate-700">
          Password
        </label>
        <input
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          disabled={isSubmitting}
          type="password"
          required
        />

          {message && (
            <p className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {message}
            </p>
          )}

          <button
            disabled={isSubmitting}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-md bg-blue-600 py-2.5 font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400"
          >
            {isSubmitting && <Loader2 className="animate-spin" size={18} />}
            {isSubmitting
              ? mode === "login"
                ? "Logging in..."
                : "Creating account..."
              : mode === "login"
                ? "Login"
                : "Create employee account"}
        </button>
      </form>
      </div>
    </div>
  );
}
