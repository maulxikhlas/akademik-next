"use client";

import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { useEffect, useState, Suspense } from "react";

function AdminLTEContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<{
    id: number;
    username: string;
    nama: string;
    role: string;
  } | null>(null);

  useEffect(() => {
    fetch("/api/me")
      .then((r) => r.json())
      .then((data) => {
        if (data && data.email) {
          setUser(data);
        } else {
          setUser(null);
        }
      })
      .catch(() => setUser(null));
  }, [pathname]);

  async function handleLogout() {
    await fetch("/api/logout", { method: "POST" });
    setUser(null);
    router.push("/login");
  }

    // Khusus halaman /login dan /register: tampilkan layar terpusat tanpa navbar/sidebar
  if (pathname === "/login" || pathname === "/register") {
    return (
      <div
        className="hold-transition login-page"
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#e9ecef",
        }}
      >
        {children}
      </div>
    );
  }

  // Semua halaman lain: layout lengkap AdminLTE
  return (
    <div className="wrapper" style={{ minHeight: "100vh" }}>
      {/* 1. Navbar Atas */}
      <nav className="main-header navbar navbar-expand navbar-white navbar-light">
        <ul className="navbar-nav">
          <li className="nav-item">
            <a className="nav-link" data-widget="pushmenu" href="#" role="button">
              <i className="fas fa-bars" />
            </a>
          </li>
          <li className="nav-item d-none d-sm-inline-block">
            <Link
              href="/"
              className={`nav-link ${pathname === "/" ? "active-top" : ""}`}
            >
              Home
            </Link>
          </li>
          <li className="nav-item d-none d-sm-inline-block">
            <Link
              href="/dashboard"
              className={`nav-link ${pathname === "/dashboard" ? "active-top" : ""}`}
            >
              Dashboard
            </Link>
          </li>
          <li className="nav-item d-none d-sm-inline-block">
            <Link
              href="/mahasiswa"
              className={`nav-link ${pathname === "/mahasiswa" ? "active-top" : ""}`}
            >
              Mahasiswa
            </Link>
          </li>
          <li className="nav-item d-none d-sm-inline-block">
            <Link
              href="/prodi"
              className={`nav-link ${pathname === "/prodi" ? "active-top" : ""}`}
            >
              Prodi
            </Link>
          </li>
          <li className="nav-item d-none d-sm-inline-block">
            <Link
              href="/nilai"
              className={`nav-link ${pathname === "/nilai" ? "active-top" : ""}`}
            >
              Nilai
            </Link>
          </li>
        </ul>

        <ul className="navbar-nav ml-auto">
          {user ? (
            <>
              <li className="nav-item d-flex align-items-center">
                <span className="nav-link font-weight-bold">
                  <i
                    className="fas fa-user-circle mr-2"
                    style={{ color: "var(--color-court-blue)" }}
                  />
                  {user.nama} ({user.role})
                </span>
              </li>
              <li className="nav-item d-flex align-items-center">
                <button
                  type="button"
                  className="btn btn-sm btn-outline-danger ml-2"
                  onClick={handleLogout}
                >
                  <i className="fas fa-sign-out-alt mr-1" />
                  Logout
                </button>
              </li>
            </>
          ) : (
            <li className="nav-item d-flex align-items-center">
              <Link href="/login" className="btn btn-sm btn-accent">
                <i className="fas fa-sign-in-alt mr-1" />
                Login
              </Link>
            </li>
          )}
        </ul>
      </nav>

      {/* 2. Sidebar Kiri */}
      <aside className="main-sidebar sidebar-dark-primary elevation-4">
        <Link href="/" className="brand-link">
          <i
            className="fas fa-graduation-cap ml-3 mr-2"
            style={{ color: "var(--color-accent)" }}
          />
          <span className="brand-text font-weight-bold">AkademikNext</span>
        </Link>

        <div className="sidebar">
          {user && (
            <div className="user-panel mt-3 pb-3 mb-3 d-flex align-items-center">
              <div className="image text-white ml-2">
                <i className="fas fa-user-circle fa-2x" />
              </div>
              <div className="info">
                <span className="d-block text-white font-weight-bold">{user.nama}</span>
                <small className="text-muted text-uppercase">{user.role}</small>
              </div>
            </div>
          )}

          <nav className="mt-2">
            <ul
              className="nav nav-pills nav-sidebar flex-column"
              data-widget="treeview"
              role="menu"
              data-accordion="false"
            >
              {/* Menu Sidebar sesuai instruksi: Dashboard, Mahasiswa, Prodi, Nilai, Data User, Logout */}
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
                  href="/mahasiswa"
                  className={`nav-link ${pathname === "/mahasiswa" ? "active" : ""}`}
                >
                  <i className="nav-icon fas fa-user-graduate" />
                  <p>Mahasiswa</p>
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  href="/prodi"
                  className={`nav-link ${pathname === "/prodi" ? "active" : ""}`}
                >
                  <i className="nav-icon fas fa-university" />
                  <p>Prodi</p>
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  href="/nilai"
                  className={`nav-link ${pathname === "/nilai" ? "active" : ""}`}
                >
                  <i className="nav-icon fas fa-clipboard-list" />
                  <p>Nilai</p>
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

              {user ? (
                <li
                  className="nav-item mt-3 pt-2"
                  style={{ borderTop: "1px solid rgba(255, 255, 255, 0.14)" }}
                >
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLogout();
                    }}
                    className="nav-link nav-logout"
                  >
                    <i className="nav-icon fas fa-sign-out-alt" />
                    <p>Logout</p>
                  </a>
                </li>
              ) : (
                <li
                  className="nav-item mt-3 pt-2"
                  style={{ borderTop: "1px solid rgba(255, 255, 255, 0.14)" }}
                >
                  <Link href="/login" className="nav-link">
                    <i
                      className="nav-icon fas fa-sign-in-alt"
                      style={{ color: "var(--color-accent)" }}
                    />
                    <p>Login</p>
                  </Link>
                </li>
              )}
            </ul>
          </nav>
        </div>
      </aside>

      {/* 3. Area Konten */}
      <div className="content-wrapper" style={{ minHeight: "calc(100vh - 114px)" }}>
        {children}
      </div>

      {/* 4. Footer */}
      <footer className="main-footer">
        <strong>AkademikNext</strong> &copy; 2026 Sistem Informasi Akademik Mahasiswa.
      </footer>
    </div>
  );
}

export default function AdminLTELayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={null}>
      <AdminLTEContent>{children}</AdminLTEContent>
    </Suspense>
  );
}

