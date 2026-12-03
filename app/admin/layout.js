import { headers } from "next/headers";
import Link from "next/link";
import "./admin.css";
import LogoutButton from "../../components/admin/LogoutButton";
import LogoMark from "../../components/LogoMark";
import { isDefaultPasswordInUse } from "../../lib/admin-auth";
import { SITE_NAME } from "../../lib/site";

export default function AdminLayout({ children }) {
  const path = headers().get("x-pathname") || "";
  if (path.startsWith("/admin/login")) return <>{children}</>;

  const nav = [
    { href: "/admin", label: "Dashboard" },
    { href: "/admin/settings", label: "Site settings" },
    { href: "/admin/calculators", label: "Calculators" },
  ];
  return (
    <div className="admin-shell">
      <aside className="admin-side">
        <div className="admin-brand">
          <LogoMark size={36} />
          <span>{SITE_NAME}</span>
        </div>
        <div className="admin-sub">Back office</div>
        <nav className="admin-nav" aria-label="Admin">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={path === n.href ? "here" : ""}
            >
              {n.label}
            </Link>
          ))}
          <Link href="/">View the site ↗</Link>
        </nav>
        <div className="spacer" />
        <LogoutButton />
      </aside>
      <div className="admin-main">
        {isDefaultPasswordInUse() && (
          <div className="admin-warn">
            <strong>Default password in use.</strong> This panel is currently
            protected by the documented local default. Set the{" "}
            <span className="mono">ADMIN_PASSWORD</span> environment variable
            (see DEPLOY-RUNBOOK.md) before sharing the admin address.
          </div>
        )}
        {children}
      </div>
    </div>
  );
}
