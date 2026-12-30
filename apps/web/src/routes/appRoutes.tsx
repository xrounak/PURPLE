import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { ProtectedRoute } from "../components/ProtectedRoute";
import HomeLayout from "../components/layouts/HomeLayout";
import { Login } from "../pages/login/Login";
import Project from "../pages/projects/Project";
import HomePage from "../pages/Home/HomePage";

// Lazy-load the heavy editor bundle only when navigating to /project/:projectId
const Editor = lazy(() => import("../pages/editor/Editor"));

function PageLoader() {
  return (
    <div className="flex h-screen items-center justify-center text-ink">
      Loading editor...
    </div>
  );
}

export function AppRoutes() {
  return (
    <Routes>
      {/* Public routes wrapped in HomeLayout */}
      <Route element={<HomeLayout />}>
        <Route path="/" element={<HomePage/>} />
        <Route path="/login" element={<Login />} />

        {/* Protected routes inside HomeLayout */}
        <Route element={<ProtectedRoute />}>
          <Route path="/project" element={<Project />} />
        </Route>
      </Route>

      {/* Full-screen protected editor route (outside HomeLayout) */}
      <Route element={<ProtectedRoute />}>
        <Route
          path="/project/:projectId"
          element={
            <Suspense fallback={<PageLoader />}>
              <Editor />
            </Suspense>
          }
        />
      </Route>

      {/* Catch-all fallback */}
      <Route path="*" element={<HomePage/>} />
    </Routes>
  );
}
