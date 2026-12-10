"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function TambahUserPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    email: "",
    password: "",
    nama: "",
    role: "user",
  });
  const [pesan, setPesan] = useState<{ teks: string; tipe: string }>({ teks: "", tipe: "" });
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setPesan({ teks: "", tipe: "" });

    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      setLoading(false);

      if (res.ok) {
        setPesan({ teks: data.message || "User berhasil ditambahkan", tipe: "success" });
        setTimeout(() => router.push("/users"), 1200);
      } else {
        setPesan({ teks: data.message || "Gagal menambahkan user", tipe: "danger" });
      }
    } catch {
      setLoading(false);
      setPesan({ teks: "Terjadi kesalahan koneksi", tipe: "danger" });
    }
  }

  return (
    <>
      {/* Content Header */}
      <div className="content-header">
        <div className="container-fluid">
          <div className="row mb-2">
            <div className="col-sm-6">
              <h1 className="m-0 font-weight-bold">
                <i
                  className="fas fa-user-plus mr-2"
                  style={{ color: "var(--color-court-blue)" }}
                />
                Tambah User Pengguna
              </h1>
            </div>
            <div className="col-sm-6">
              <ol className="breadcrumb float-sm-right">
                <li className="breadcrumb-item">
                  <Link href="/dashboard">Dashboard</Link>
                </li>
                <li className="breadcrumb-item">
                  <Link href="/users">Users</Link>
                </li>
                <li className="breadcrumb-item active">Tambah</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="content">
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-md-8 col-lg-6">
              {/* Notifikasi Alert */}
              {pesan.teks && (
                <div className={`alert alert-${pesan.tipe} alert-dismissible fade show`} role="alert">
                  <i className={`fas fa-${pesan.tipe === "success" ? "check-circle" : "exclamation-triangle"} mr-2`} />
                  {pesan.teks}
                </div>
              )}

              <div className="card card-primary card-outline">
                <div className="card-header">
                  <h3 className="card-title font-weight-bold">
                    <i className="fas fa-id-badge mr-1" /> Form Pengguna Baru
                  </h3>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="card-body">
                    <div className="form-group">
                      <label>Email</label>
                      <input
                        type="email"
                        className="form-control"
                        placeholder="Masukkan email unik"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>Password</label>
                      <input
                        type="password"
                        className="form-control"
                        placeholder="Masukkan password"
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>Nama Lengkap</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Masukkan nama lengkap"
                        value={form.nama}
                        onChange={(e) => setForm({ ...form, nama: e.target.value })}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>Role Pengguna</label>
                      <select
                        className="form-control"
                        value={form.role}
                        onChange={(e) => setForm({ ...form, role: e.target.value })}
                        required
                      >
                        <option value="user">User (Pengguna Biasa)</option>
                        <option value="admin">Admin (Administrator)</option>
                      </select>
                    </div>
                  </div>

                  <div className="card-footer">
                    <button
                      type="submit"
                      className="btn btn-primary mr-2"
                      disabled={loading}
                    >
                      <i className="fas fa-save mr-1" />
                      {loading ? "Menyimpan..." : "Simpan User"}
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-primary"
                      onClick={() => router.push("/users")}
                    >
                      <i className="fas fa-arrow-left mr-1" /> Batal
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
