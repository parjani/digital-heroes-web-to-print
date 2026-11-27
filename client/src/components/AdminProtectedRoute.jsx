
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function AdminProtectedRoute() {
  const {
    user,
    profile,
    isAuthenticated,
    isAdmin,
    loading,
    profileLoading,
  } = useAuth();

  console.log("ADMIN ROUTE CHECK:", {
    userId: user?.id,
    profile,
    isAuthenticated,
    isAdmin,
    loading,
    profileLoading,
  });

  if (loading || profileLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080808] text-white">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-[#FF642F] border-t-transparent" />
          <p className="text-sm text-gray-400">
            Verifying admin access...
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default AdminProtectedRoute;
