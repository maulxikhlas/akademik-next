"use client";

import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";

function SidebarNav() {
  const pathname = usePathname();

  return (
    <ul
      className="nav nav-pills nav-sidebar flex-column"
      data-widget="treeview"
      role="menu"
    >
      <li className="nav-item">
        <Link
          href="/dashboard"
          className={`nav-link ${pathname === "/dashboard" ? "active" : ""}`}
        >
          <i className="nav-icon fas fa-tachometer-alt" />
          <p>Dashboard</p>
        </Link>
      </li>
      <li className="nav-item">
        <Link
          href="/users"
          className={`nav-link ${pathname.startsWith("/users") ? "active" : ""}`}
        >
          <i className="nav-icon fas fa-users" />
          <p>Data User</p>
        </Link>
      </li>
    </ul>
  );
}

export default function AdminSidebar({ nama }: { nama: string }) {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/logout", { method: "POST" });
    router.push("/login");
  }

  return (
    <>
      {/* Navbar Atas */}
      <nav className="main-header navbar navbar-expand navbar-white navbar-light">
        <ul className="navbar-nav">
          <li className="nav-item">
            <a className="nav-link" data-widget="pushmenu" href="#" role="button">
              <i className="fas fa-bars" />
            </a>
          </li>
          <li className="nav-item d-none d-sm-inline-block">
            <Link href="/dashboard" className="nav-link">
              Home
            </Link>
          </li>
        </ul>
        <ul className="navbar-nav ml-auto">
          <li className="nav-item">
            <span className="nav-link text-muted">
              <i className="fas fa-user mr-1" />
              {nama}
            </span>
          </li>
          <li className="nav-item">
            <button
              className="btn btn-sm btn-outline-secondary ml-2 mt-2"
              onClick={handleLogout}
            >
              <i className="fas fa-sign-out-alt mr-1" />
              Logout
            </button>
          </li>
        </ul>
      </nav>

      {/* Sidebar */}
      <aside className="main-sidebar sidebar-dark-primary elevation-4">
        <Link href="/dashboard" className="brand-link">
          <span className="brand-text font-weight-bold ml-3">AkademikNext</span>
        </Link>

        <div className="sidebar">
          <div className="user-panel mt-3 pb-3 mb-3 d-flex">
            <div className="image">
              <i className="fas fa-user-circle fa-2x text-white ml-1" />
            </div>
            <div className="info">
              <span className="d-block text-white">{nama}</span>
            </div>
          </div>

          <nav className="mt-2">
            <Suspense fallback={null}>
              <SidebarNav />
            </Suspense>
          </nav>
        </div>
      </aside>
    </>
  );
}
