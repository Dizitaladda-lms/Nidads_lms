"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { withAdminCsrf } from "@/lib/client-csrf";

const AdminLogoutButton = ({ endpoint = "/api/admin/session", redirectTo = "/admin/login", csrfCookie = "admin_csrf" }) => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    try {
      const response = endpoint === "/api/admin/session"
        ? await fetch(endpoint, withAdminCsrf({ method: "DELETE" }))
        : await fetch(endpoint, { method: "DELETE", headers: { "X-CSRF-Token": decodeURIComponent(document.cookie.match(new RegExp(`(?:^|; )${csrfCookie}=([^;]*)`))?.[1] || "") } });
      if (!response.ok) {
        throw new Error("Unable to sign out. Please retry.");
      }
      router.push(redirectTo);
      router.refresh();
    } catch (error) {
      console.error(error);
      alert(error.message || "Unable to sign out. Please retry.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button type="button" className="btn btn--ghost admin-logout" onClick={handleLogout} disabled={loading}>
      {loading ? "Signing out..." : "Sign Out"}
    </button>
  );
};

export default AdminLogoutButton;
