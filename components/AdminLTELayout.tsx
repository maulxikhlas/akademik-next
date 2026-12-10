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

  // Semua halaman lain: layout lengkap AdminLTE (tanpa navbar atas)
  return (
    <div className="wrapper" style={{ minHeight: "100vh" }}>
      {/* Sidebar Kiri */}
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
                  href="/dosen"
                  className={`nav-link ${pathname === "/dosen" ? "active" : ""}`}
                >
                  <i className="nav-icon fas fa-chalkboard-teacher" />
                  <p>Dosen</p>
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  href="/matakuliah"
                  className={`nav-link ${pathname === "/matakuliah" ? "active" : ""}`}
                >
                  <i className="nav-icon fas fa-book" />
                  <p>Matakuliah</p>
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  href="/jadwal"
                  className={`nav-link ${pathname === "/jadwal" ? "active" : ""}`}
                >
                  <i className="nav-icon fas fa-calendar-alt" />
                  <p>Jadwal</p>
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  href="/laporan"
                  className={`nav-link ${pathname === "/laporan" ? "active" : ""}`}
                >
                  <i className="nav-icon fas fa-chart-bar" />
                  <p>Laporan</p>
                </Link>
              </li>

              {user?.role === "admin" && (
                <li className="nav-item">
                  <Link
                    href="/users"
                    className={`nav-link ${pathname.startsWith("/users") ? "active" : ""}`}
                  >
                    <i className="nav-icon fas fa-users" />
                    <p>Data User</p>
                  </Link>
                </li>
              )}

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
      <div className="content-wrapper" style={{ minHeight: "calc(100vh - 57px)" }}>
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

