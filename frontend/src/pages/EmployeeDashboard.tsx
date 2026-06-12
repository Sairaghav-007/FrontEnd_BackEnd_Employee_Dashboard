import { useEffect, useState } from "react";
import { api } from "../api/client";
import { useAuthStore } from "../store/AuthStore";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  Bell,
  BookOpen,
  CalendarClock,
  CheckCircle,
  Clock,
  LogOut,
  TrendingUp,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

interface DashboardData {
  completedCourses: number;
  dueCourses: number;
  inProgressCourses: number;
  upcomingCourses: number;
  chartLabels: string[];
  chartValues: number[];
}

export function EmployeeDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const logout = useAuthStore((state) => state.logout);
  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/employee/dashboard").then((response) => setData(response.data));
  }, []);

  const chartData =
    data?.chartLabels.map((label, index) => ({
      name: label,
      value: data.chartValues[index],
    })) || [];

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-[#f4f7fb]">
      <header className="border-b border-slate-200 bg-white/95 px-4 py-3 shadow-sm md:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
        <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
              Learning workspace
            </p>
            <h1 className="text-xl font-semibold text-slate-950">
            Employee Dashboard
          </h1>
          <p className="text-sm text-slate-500">Welcome, {user?.fullName}</p>
        </div>

        <div className="flex items-center gap-3">
            <button className="rounded-md border border-slate-200 bg-white p-2 text-slate-700 shadow-sm hover:bg-slate-50">
            <Bell size={18} />
          </button>

          <button
            onClick={handleLogout}
              className="flex items-center gap-2 rounded-md bg-slate-950 px-3 py-2 text-sm font-medium text-white shadow-sm hover:bg-slate-800"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl p-4 md:p-8">
        <section className="mb-6 rounded-lg border border-slate-200 bg-slate-950 p-5 text-white shadow-lg shadow-slate-300/50 md:p-6">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-medium text-cyan-200">
                Today&apos;s learning summary
              </p>
              <h2 className="mt-2 text-2xl font-semibold">
                Keep your assigned courses on track.
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
                Review due items, continue active modules, and check upcoming
                learning before deadlines arrive.
              </p>
            </div>
            <button
              onClick={() => navigate("/employee/courses")}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-sm hover:bg-cyan-50"
            >
              <BookOpen size={17} />
              Open Courses
            </button>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            icon={<CheckCircle />}
            label="Completed"
            value={data?.completedCourses || 0}
            tone="emerald"
          />
          <StatCard
            icon={<Clock />}
            label="Due"
            value={data?.dueCourses || 0}
            tone="rose"
          />
          <StatCard
            icon={<TrendingUp />}
            label="In Progress"
            value={data?.inProgressCourses || 0}
            tone="blue"
          />
          <StatCard
            icon={<CalendarClock />}
            label="Upcoming"
            value={data?.upcomingCourses || 0}
            tone="amber"
          />
        </section>

        <section className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-slate-900">Course Progress</h2>
                <p className="text-sm text-slate-500">Completion overview</p>
              </div>
              <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                Live
              </span>
            </div>
            <div className="mt-4 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <XAxis dataKey="name" tickLine={false} axisLine={false} />
                  <YAxis tickLine={false} axisLine={false} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#2563eb" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div>
              <h2 className="font-semibold text-slate-900">Distribution</h2>
              <p className="text-sm text-slate-500">Status split by course count</p>
            </div>
            <div className="mt-4 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={chartData} dataKey="value" outerRadius={90} label>
                    {chartData.map((_, index) => (
                      <Cell
                        key={index}
                        fill={["#2563eb", "#dc2626", "#f59e0b", "#16a34a"][index]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        <section className="mt-6 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-slate-900">Upcoming Courses</h2>
              <p className="text-sm text-slate-500">Assigned items approaching soon</p>
            </div>
            <button
              onClick={() => navigate("/employee/courses")}
              className="rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              View Courses
            </button>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {[
              ["Cyber Security Basics", "TECHNICAL", "border-blue-200 bg-blue-50 text-blue-800"],
              ["Workplace Safety", "COMPLIANCE", "border-rose-200 bg-rose-50 text-rose-800"],
              ["Leadership 101", "HR", "border-emerald-200 bg-emerald-50 text-emerald-800"],
            ].map(([course, category, tone]) => (
              <div key={course} className={`rounded-lg border p-4 ${tone}`}>
                <p className="text-xs font-semibold uppercase">{category}</p>
                <h3 className="mt-2 font-semibold text-slate-950">{course}</h3>
                <p className="mt-1 text-sm opacity-80">Due this month</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  tone,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  tone: "emerald" | "rose" | "blue" | "amber";
}) {
  const tones = {
    emerald: "border-emerald-100 bg-emerald-50 text-emerald-700",
    rose: "border-rose-100 bg-rose-50 text-rose-700",
    blue: "border-blue-100 bg-blue-50 text-blue-700",
    amber: "border-amber-100 bg-amber-50 text-amber-700",
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div className={`rounded-md border p-2 ${tones[tone]}`}>{icon}</div>
        <span className="text-3xl font-semibold text-slate-950">{value}</span>
      </div>
      <p className="mt-3 text-sm font-medium text-slate-600">{label}</p>
    </div>
  );
}
