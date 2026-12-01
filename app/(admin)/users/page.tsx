"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type User = {
  id: number;
  username: string;
  nama: string;
  role: string;
};

export default function UsersPage() {
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [pesan, setPesan] = useState<{ teks: string; tipe: string }>({ teks: "", tipe: "" });
  const [loading, setLoading] = useState(true);

  async function loadUsers() {
    setLoading(true);
    try {
      const res = await fetch("/api/users");
      if (res.ok) {
        setUsers(await res.json());
      }
    } catch {
      setPesan({ teks: "Gagal memuat data user", tipe: "danger" });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let batal = false;

    fetch("/api/users")
      .then(async (res) => {
        const data = await res.json();
        if (batal) return;

        if (res.ok) {
          setUsers(data);
        } else {
          setPesan({ teks: data.message || "Gagal memuat data user", tipe: "danger" });
        }
      })
      .catch(() => {
        if (!batal) setPesan({ teks: "Gagal terhubung ke server", tipe: "danger" });
      })
      .finally(() => {
        if (!batal) setLoading(false);
      });

    return () => {
      batal = true;
    };
  }, []);

  async function handleDelete(id: number, nama: string) {
    if (!confirm(`Yakin ingin menghapus user "${nama}"?`)) return;

    try {
      const res = await fetch(`/api/users/${id}`, { method: "DELETE" });
      const data = await res.json();

      if (res.ok) {
        setPesan({ teks: data.message || "User berhasil dihapus", tipe: "success" });
        loadUsers();
      } else {
        setPesan({ teks: data.message || "Gagal menghapus user", tipe: "danger" });
      }
    } catch {
      setPesan({ teks: "Terjadi kesalahan saat menghapus user", tipe: "danger" });
    }

    setTimeout(() => setPesan({ teks: "", tipe: "" }), 4000);
  }

  return (
    <>
      {/* Content Header */}
      <div className="content-header">
        <div className="container-fluid">
          <div className="row mb-2">
            <div className="col-sm-6">
              <h1 className="m-0 font-weight-bold">
                <i className="fas fa-users mr-2 text-primary" />
                Data User Pengguna
              </h1>
            </div>
            <div className="col-sm-6">
              <ol className="breadcrumb float-sm-right">
                <li className="breadcrumb-item">
                  <Link href="/dashboard">Dashboard</Link>
                </li>
                <li className="breadcrumb-item active">Users</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="content">
        <div className="container-fluid">
          {/* Notifikasi Alert */}
          {pesan.teks && (
            <div className={`alert alert-${pesan.tipe} alert-dismissible fade show`} role="alert">
              <i className={`fas fa-${pesan.tipe === "success" ? "check-circle" : "exclamation-triangle"} mr-2`} />
              {pesan.teks}
              <button
                type="button"
                className="close"
                onClick={() => setPesan({ teks: "", tipe: "" })}
              >
                <span>&times;</span>
              </button>
            </div>
          )}

          <div className="card card-outline card-primary">
            <div className="card-header">
              <h3 className="card-title font-weight-bold">
                <i className="fas fa-user-shield mr-1" />
                Daftar Pengguna Sistem
              </h3>
              <div className="card-tools">
                <Link href="/users/tambah" className="btn btn-primary btn-sm">
                  <i className="fas fa-plus mr-1" /> Tambah User
                </Link>
              </div>
            </div>

            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-bordered table-striped table-hover mb-0">
                  <thead className="thead-light">
                    <tr>
                      <th style={{ width: "60px" }} className="text-center">No</th>
                      <th>Username</th>
                      <th>Nama Lengkap</th>
                      <th style={{ width: "120px" }} className="text-center">Role</th>
                      <th style={{ width: "160px" }} className="text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan={5} className="text-center py-4">
                          <i className="fas fa-spinner fa-spin mr-2" />
                          Memuat data pengguna...
                        </td>
                      </tr>
                    ) : users.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="text-center py-4 text-muted">
                          Belum ada data user.
                        </td>
                      </tr>
                    ) : (
                      users.map((u, i) => (
                        <tr key={u.id}>
                          <td className="text-center">{i + 1}</td>
                          <td className="font-weight-bold">{u.username}</td>
                          <td>{u.nama}</td>
                          <td className="text-center">
                            <span
                              className={`badge ${
                                u.role === "admin" ? "badge-danger" : "badge-info"
                              } px-2 py-1 text-uppercase`}
                            >
                              {u.role}
                            </span>
                          </td>
                          <td className="text-center">
                            <button
                              className="btn btn-warning btn-sm mr-1"
                              onClick={() => router.push(`/users/edit/${u.id}`)}
                              title="Edit User"
                            >
                              <i className="fas fa-edit mr-1" /> Edit
                            </button>
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => handleDelete(u.id, u.nama)}
                              title="Hapus User"
                            >
                              <i className="fas fa-trash mr-1" /> Hapus
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="card-footer text-muted text-sm">
              <i className="fas fa-info-circle mr-1" />
              Total terdaftar: <strong>{users.length}</strong> pengguna.
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
