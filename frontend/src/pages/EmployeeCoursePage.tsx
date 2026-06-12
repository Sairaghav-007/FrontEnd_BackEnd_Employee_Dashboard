import { useEffect, useState } from "react";
import { api } from "../api/client";
import { useNavigate } from "react-router-dom";
import { ArrowRight, BookOpen, CalendarDays, Filter, Loader2, Search } from "lucide-react";

interface Course {
  id: number;
  title: string;
  category: string;
  description: string;
  dueDate: string;
}

export function EmployeeCoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    api
      .get("/employee/courses", { params: { search } })
      .then((response) => {
        setCourses(response.data);
      })
      .finally(() => setLoading(false));
  }, [search]);

  const filteredCourses =
    category === "ALL"
      ? courses
      : courses.filter((course) => course.category === category);

  const categories = ["ALL", ...Array.from(new Set(courses.map((course) => course.category)))];

  return (
    <div className="min-h-screen bg-[#f4f7fb] p-4 md:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm md:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                Course library
              </p>
              <h1 className="mt-1 text-2xl font-semibold text-slate-950">
                My Courses
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                Search assigned learning, filter by course type, and continue
                the module you need to complete next.
              </p>
            </div>

            <div className="grid gap-2 sm:grid-cols-[minmax(220px,1fr)_190px]">
              <label className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  size={18}
                />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search courses"
                  className="w-full rounded-md border border-slate-300 bg-white py-2 pl-10 pr-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />
              </label>

              <label className="relative">
                <Filter
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  size={18}
                />
                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="w-full rounded-md border border-slate-300 bg-white py-2 pl-10 pr-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                >
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item === "ALL" ? "All courses" : item}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="mt-6 grid min-h-64 place-items-center rounded-lg border border-slate-200 bg-white shadow-sm">
            <div className="text-center">
              <Loader2 className="mx-auto animate-spin text-blue-600" size={30} />
              <p className="mt-3 text-sm font-medium text-slate-600">
                Loading courses...
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredCourses.map((course) => {
            const theme = getCourseTheme(course.category);

            return (
              <button
                key={course.id}
                onClick={() => navigate(`/employee/courses/${course.id}`)}
                className={`group rounded-lg border bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg ${theme.border}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className={`rounded-md p-2 ${theme.icon}`}>
                    <BookOpen size={20} />
                  </div>
                  <span className={`rounded-md px-2.5 py-1 text-xs font-semibold uppercase ${theme.badge}`}>
                    {course.category}
                  </span>
                </div>

                <h2 className="mt-4 text-lg font-semibold text-slate-950">
                  {course.title}
                </h2>
                <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500">
                  {course.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <p className="inline-flex items-center gap-2 text-sm font-medium text-slate-600">
                    <CalendarDays size={16} className={theme.text} />
                    Due: {course.dueDate}
                  </p>
                  <span className={`inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold transition group-hover:translate-x-1 ${theme.icon}`}>
                    View course
                    <ArrowRight size={17} />
                  </span>
                </div>
              </button>
            );
          })}

            {filteredCourses.length === 0 && (
              <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500 md:col-span-2 xl:col-span-3">
                No courses found for this search.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function getCourseTheme(category: string) {
  const key = category?.toUpperCase();

  if (key === "COMPLIANCE") {
    return {
      border: "border-rose-200",
      badge: "bg-rose-50 text-rose-700",
      icon: "bg-rose-50 text-rose-700",
      text: "text-rose-600",
    };
  }

  if (key === "TECHNICAL") {
    return {
      border: "border-blue-200",
      badge: "bg-blue-50 text-blue-700",
      icon: "bg-blue-50 text-blue-700",
      text: "text-blue-600",
    };
  }

  if (key === "HR") {
    return {
      border: "border-emerald-200",
      badge: "bg-emerald-50 text-emerald-700",
      icon: "bg-emerald-50 text-emerald-700",
      text: "text-emerald-600",
    };
  }

  return {
    border: "border-amber-200",
    badge: "bg-amber-50 text-amber-700",
    icon: "bg-amber-50 text-amber-700",
    text: "text-amber-600",
  };
}
