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
import NotFoundPage from "../pages/misc/NotFoundPage";
import { NAVIGATION_ITEMS } from "../navigation/navigationConfig";

// Each module has a descriptive *Page.jsx entry file and its own components folder.
const modulePages = import.meta.glob(
  "../pages/RestaurantModules/**/*Page.jsx",
  { eager: true, import: "default" }
);

function AppRouteContent() {
  const { user, loading } = useAuth();
  if (loading) return <Loader label="Preparing your workspace..." fullPage />;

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
            {NAVIGATION_ITEMS.map((item) => {
              const Page = modulePages[`../pages/RestaurantModules/${item.pageFolder}/${item.pageComponent}`];
              return (
                <Route
                  key={item.id}
                  path={item.path}
                  element={Page ? <Page /> : <NotFoundPage />}
                />
              );
            })}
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
