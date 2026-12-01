"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Stats = {
  mahasiswa: number;
  prodi: number;
  users: number;
};

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats>({ mahasiswa: 0, prodi: 0, users: 0 });
  const [loading, setLoading] = useState(true);
  const [namaUser, setNamaUser] = useState("Admin");

  useEffect(() => {
    async function loadStats() {
      try {
        const res = await fetch("/api/dashboard");
        if (res.ok) {
          const data = await res.json();
          setStats(data);
        }
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    }

    async function loadUser() {
      try {
        const res = await fetch("/api/me");
        if (res.ok) {
          const data = await res.json();
          if (data && data.nama) {
            setNamaUser(data.nama);
          }
        }
      } catch {
        // ignore
      }
    }

    loadStats();
    loadUser();
  }, []);

  return (
    <>
      {/* Content Header */}
      <div className="content-header">
        <div className="container-fluid">
          <div className="row mb-2">
            <div className="col-sm-6">
              <h1 className="m-0 font-weight-bold">
                <i className="fas fa-tachometer-alt mr-2 text-primary" />
                Dashboard
              </h1>
            </div>
            <div className="col-sm-6">
              <ol className="breadcrumb float-sm-right">
                <li className="breadcrumb-item">
                  <Link href="/">Home</Link>
                </li>
                <li className="breadcrumb-item active">Dashboard</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="content">
        <div className="container-fluid">
          {loading ? (
            <div className="alert alert-info">
              <i className="fas fa-spinner fa-spin mr-2" />
              Memuat data statistik...
            </div>
          ) : (
            <div className="row">
              {/* Info Box: Mahasiswa */}
              <div className="col-12 col-sm-4">
                <div className="info-box elevation-1">
                  <span className="info-box-icon bg-info elevation-1">
                    <i className="fas fa-user-graduate" />
                  </span>
                  <div className="info-box-content">
                    <span className="info-box-text text-uppercase font-weight-bold">
                      Jumlah Mahasiswa
                    </span>
                    <span className="info-box-number" style={{ fontSize: "1.6rem" }}>
                      {stats.mahasiswa}
                    </span>
                  </div>
                </div>
              </div>

              {/* Info Box: Prodi */}
              <div className="col-12 col-sm-4">
                <div className="info-box elevation-1">
                  <span className="info-box-icon bg-success elevation-1">
                    <i className="fas fa-university" />
                  </span>
                  <div className="info-box-content">
                    <span className="info-box-text text-uppercase font-weight-bold">
                      Jumlah Program Studi
                    </span>
                    <span className="info-box-number" style={{ fontSize: "1.6rem" }}>
                      {stats.prodi}
                    </span>
                  </div>
                </div>
              </div>

              {/* Info Box: User */}
              <div className="col-12 col-sm-4">
                <div className="info-box elevation-1">
                  <span className="info-box-icon bg-warning elevation-1">
                    <i className="fas fa-users-cog" />
                  </span>
                  <div className="info-box-content">
                    <span className="info-box-text text-uppercase font-weight-bold">
                      Jumlah User
                    </span>
                    <span className="info-box-number" style={{ fontSize: "1.6rem" }}>
                      {stats.users}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Card Selamat Datang & Pintasan */}
          <div className="row mt-3">
            <div className="col-12">
              <div className="card card-primary card-outline">
                <div className="card-header">
                  <h3 className="card-title font-weight-bold">
                    <i className="fas fa-user-shield mr-2 text-primary" />
                    Panel Kendali Admin
                  </h3>
                </div>
                <div className="card-body">
                  <h5>
                    Selamat datang kembali, <strong>{namaUser}</strong>!
                  </h5>
                  <p className="text-muted">
                    Anda berada pada panel kontrol Sistem Informasi Akademik berbasis AdminLTE v3.
                    Silakan gunakan tombol akses cepat di bawah ini untuk mengelola data:
                  </p>
                  <div className="d-flex flex-wrap mt-3">
                    <Link href="/users" className="btn btn-primary mr-2 mb-2">
                      <i className="fas fa-users mr-1" /> Kelola Data User
                    </Link>
                    <Link href="/mahasiswa" className="btn btn-info mr-2 mb-2">
                      <i className="fas fa-user-graduate mr-1" /> Kelola Data Mahasiswa
                    </Link>
                    <Link href="/prodi" className="btn btn-success mr-2 mb-2">
                      <i className="fas fa-university mr-1" /> Kelola Program Studi
                    </Link>
                    <Link href="/nilai" className="btn btn-warning mb-2">
                      <i className="fas fa-clipboard-list mr-1" /> Rekap Nilai Mahasiswa
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
