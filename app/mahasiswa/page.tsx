"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Mahasiswa = {
  id: number;
  nim: string;
  nama: string;
  prodi: string;
  email: string;
};

const initialForm = {
  nim: "",
  nama: "",
  prodi: "",
  email: "",
};

export default function MahasiswaPage() {
  const [data, setData] = useState<Mahasiswa[]>([]);
  const [form, setForm] = useState(initialForm);
  const [editId, setEditId] = useState<number | null>(null);
  const [pesan, setPesan] = useState<{ teks: string; tipe: string }>({ teks: "", tipe: "" });
  const [loading, setLoading] = useState(false);

  // READ
  async function loadData() {
    setLoading(true);
    try {
      const response = await fetch("/api/mahasiswa");
      const result = await response.json();

      if (response.ok) {
        setData(result);
      } else {
        setPesan({ teks: result.message || "Gagal mengambil data", tipe: "danger" });
      }
    } catch {
      setPesan({ teks: "Gagal terhubung ke server", tipe: "danger" });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let batal = false;

    fetch("/api/mahasiswa")
      .then(async (response) => {
        const result = await response.json();
        if (batal) return;

        if (response.ok) {
          setData(result);
        } else {
          setPesan({ teks: result.message || "Gagal mengambil data", tipe: "danger" });
        }
      })
      .catch(() => {
        if (!batal) setPesan({ teks: "Gagal terhubung ke server", tipe: "danger" });
      });

    return () => {
      batal = true;
    };
  }, []);

  // CREATE & UPDATE
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const url = editId ? `/api/mahasiswa/${editId}` : "/api/mahasiswa";
    const method = editId ? "PUT" : "POST";

    const response = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const result = await response.json();

    if (response.ok) {
      setPesan({ teks: result.message || "Operasi berhasil", tipe: "success" });
      setForm(initialForm);
      setEditId(null);
      loadData();
    } else {
      setPesan({ teks: result.message || "Operasi gagal", tipe: "danger" });
    }

    setTimeout(() => setPesan({ teks: "", tipe: "" }), 4000);
  }

  // EDIT
  function handleEdit(item: Mahasiswa) {
    setForm({
      nim: item.nim,
      nama: item.nama,
      prodi: item.prodi,
      email: item.email,
    });
    setEditId(item.id);
    setPesan({ teks: "", tipe: "" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // DELETE
  async function handleDelete(id: number, nama: string) {
    const yakin = confirm(`Yakin ingin menghapus mahasiswa "${nama}"?`);
    if (!yakin) return;

    const response = await fetch(`/api/mahasiswa/${id}`, {
      method: "DELETE",
    });

    const result = await response.json();
    if (response.ok) {
      setPesan({ teks: result.message || "Data berhasil dihapus", tipe: "success" });
      loadData();
    } else {
      setPesan({ teks: result.message || "Gagal menghapus data", tipe: "danger" });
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
                <i
                  className="fas fa-user-graduate mr-2"
                  style={{ color: "var(--color-court-blue)" }}
                />
                Manajemen Data Mahasiswa
              </h1>
            </div>
            <div className="col-sm-6">
              <ol className="breadcrumb float-sm-right">
                <li className="breadcrumb-item">
                  <Link href="/">Home</Link>
                </li>
                <li className="breadcrumb-item active">Mahasiswa</li>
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

          {/* Form Card */}
          <div className="card card-outline card-primary">
            <div className="card-header">
              <h3 className="card-title font-weight-bold">
                <i
                  className={`fas fa-${editId ? "edit" : "plus-circle"} mr-1`}
                  style={{ color: "var(--color-court-blue)" }}
                />
                {editId ? "Edit Data Mahasiswa" : "Tambah Mahasiswa Baru"}
              </h3>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="card-body">
                <div className="row">
                  <div className="col-md-6 form-group">
                    <label>NIM</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Masukkan NIM"
                      value={form.nim}
                      onChange={(e) => setForm({ ...form, nim: e.target.value })}
                      required
                    />
                  </div>

                  <div className="col-md-6 form-group">
                    <label>Nama Mahasiswa</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Masukkan Nama Lengkap"
                      value={form.nama}
                      onChange={(e) => setForm({ ...form, nama: e.target.value })}
                      required
                    />
                  </div>

                  <div className="col-md-6 form-group">
                    <label>Program Studi</label>
                    <select
                      className="form-control"
                      value={form.prodi}
                      onChange={(e) => setForm({ ...form, prodi: e.target.value })}
                      required
                    >
                      <option value="">-- Pilih Program Studi --</option>
                      <option value="Pendidikan Teknologi Informasi">Pendidikan Teknologi Informasi</option>
                      <option value="Sistem Informasi">Sistem Informasi</option>
                      <option value="Informatika">Informatika</option>
                      <option value="Bisnis Digital">Bisnis Digital</option>
                    </select>
                  </div>

                  <div className="col-md-6 form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="contoh@email.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="card-footer">
                <button type="submit" className="btn btn-primary mr-2">
                  <i className="fas fa-save mr-1" />
                  {editId ? "Update Data" : "Simpan Data"}
                </button>

                {editId && (
                  <button
                    type="button"
                    className="btn btn-outline-primary"
                    onClick={() => {
                      setForm(initialForm);
                      setEditId(null);
                    }}
                  >
                    <i className="fas fa-times mr-1" />
                    Batal
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Table Card */}
          <div className="card card-outline card-primary">
            <div className="card-header">
              <h3 className="card-title font-weight-bold">
                <i className="fas fa-list mr-1" />
                Daftar Mahasiswa Terdaftar
              </h3>
              <div className="card-tools">
                <span className="badge badge-neutral-blue px-2 py-1">
                  Total: {data.length} Mahasiswa
                </span>
              </div>
            </div>

            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-bordered table-striped table-hover mb-0">
                  <thead className="thead-light">
                    <tr>
                      <th style={{ width: "50px" }} className="text-center">No</th>
                      <th>NIM</th>
                      <th>Nama Lengkap</th>
                      <th>Program Studi</th>
                      <th>Email</th>
                      <th style={{ width: "170px", whiteSpace: "nowrap" }} className="text-center">
                        Aksi
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading && data.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="text-center py-4">
                          <i className="fas fa-spinner fa-spin mr-2" />
                          Memuat data mahasiswa...
                        </td>
                      </tr>
                    ) : data.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="text-center py-4 text-muted">
                          Belum ada data mahasiswa di database.
                        </td>
                      </tr>
                    ) : (
                      data.map((item, index) => (
                        <tr key={item.id}>
                          <td className="text-center">{index + 1}</td>
                          <td className="font-weight-bold">{item.nim}</td>
                          <td>{item.nama}</td>
                          <td>
                            <span className="badge badge-neutral-blue px-2 py-1">
                              {item.prodi}
                            </span>
                          </td>
                          <td>{item.email}</td>
                          <td className="text-center">
                            <div
                              className="d-flex justify-content-center align-items-center flex-nowrap"
                              style={{ gap: "0.35rem" }}
                            >
                              <button
                                type="button"
                                onClick={() => handleEdit(item)}
                                className="btn btn-outline-primary btn-sm"
                                title="Edit Mahasiswa"
                              >
                                <i className="fas fa-edit mr-1" /> Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDelete(item.id, item.nama)}
                                className="btn btn-danger btn-sm"
                                title="Hapus Mahasiswa"
                              >
                                <i className="fas fa-trash mr-1" /> Hapus
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
