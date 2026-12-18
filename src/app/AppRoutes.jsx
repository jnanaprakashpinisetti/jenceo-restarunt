import React, { Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { Loader } from "../components/componentRegistry";
import ProtectedRoute from "../authorization/ProtectedRoute/ProtectedRoute";
import { PublicRoutes } from "../routes/PublicRoutes";
import { PrivateRoutes } from "../routes/PrivateRoutes";
import Login from "../pages/auth/Login";
import ForgotPassword from "../pages/auth/ForgotPassword";
import ResetPassword from "../pages/auth/ResetPassword";
import DashboardPage from "../pages/Dashboard/DashboardPage";
import NotFoundPage from "../pages/misc/NotFoundPage";
import AdminPage from "../pages/Admin/AdminPage";
import ApprovalsPage from "../pages/Approvals/ApprovalsPage";
import ReportsPage from "../pages/Reports/ReportsPage";
import LoginTrackerPage from "../pages/LoginTracker/LoginTrackerPage";
import EmployeesPage from "../pages/Employees/EmployeesPage";
import AttendancePage from "../pages/Attendance/AttendancePage";
import EventsPage from "../pages/Events/EventsPage";
import AssetsPage from "../pages/Assets/AssetsPage";
import TasksPage from "../pages/Tasks/TasksPage";
import WebsitePage from "../pages/Website/WebsitePage";
import ModuleWorkspacePage from "../pages/ModuleWorkspace/ModuleWorkspacePage";
import { NAVIGATION_ITEMS } from "../navigation/navigationConfig";
function AppRouteContent() {
  const { user, loading } = useAuth();
  if (loading) return <Loader label="Preparing your workspace..." fullPage />;
  const implemented = {
    "/dashboard": <DashboardPage />,
    "/admin": <AdminPage />,
    "/reports": <ReportsPage />,
    "/login-tracker": <LoginTrackerPage />,
    "/people/employees": <EmployeesPage />,
    "/people/attendance": <AttendancePage />,
    "/events": <EventsPage />,
    "/assets": <AssetsPage />,
    "/operations/tasks": <TasksPage />,
    "/website": <WebsitePage />,
  };
  return (
    <Suspense fallback={<Loader fullPage />}>
      <Routes>
        <Route element={<PublicRoutes user={user} />}>
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route element={<PrivateRoutes />}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            {NAVIGATION_ITEMS.map((item) => (
              <Route
                key={item.id}
                path={item.path}
                element={implemented[item.path] || <ModuleWorkspacePage />}
              />
            ))}
            <Route path="/approvals" element={<ApprovalsPage />} />
          </Route>
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
export default function AppRoutes() {
  return <AppRouteContent />;
}
