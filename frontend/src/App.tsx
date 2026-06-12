import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { LoginPage } from "./pages/LoginPage";
import { EmployeeDashboard } from "./pages/EmployeeDashboard";
import { EmployeeCoursesPage } from "./pages/EmployeeCoursePage";
import { CourseDetailPage } from "./pages/CourseDetailPage";
import { ProtectedRoute } from "./routes/ProtectedRoute";
import { SimpleDashboard } from "./components/SimpleDashboard";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<LoginPage />} />

        <Route
          path="/employee"
          element={
            <ProtectedRoute allowedRoles={["EMPLOYEE"]}>
              <EmployeeDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/employee/courses"
          element={
            <ProtectedRoute allowedRoles={["EMPLOYEE"]}>
              <EmployeeCoursesPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/employee/courses/:id"
          element={
            <ProtectedRoute allowedRoles={["EMPLOYEE"]}>
              <CourseDetailPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <SimpleDashboard title="Admin Dashboard" />
            </ProtectedRoute>
          }
        />

        <Route
          path="/hr"
          element={
            <ProtectedRoute allowedRoles={["HR"]}>
              <SimpleDashboard title="HR Dashboard" />
            </ProtectedRoute>
          }
        />

        <Route
          path="/manager"
          element={
            <ProtectedRoute allowedRoles={["MANAGER"]}>
              <SimpleDashboard title="Manager Dashboard" />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}