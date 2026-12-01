"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Prodi = {
  id: number;
  kode: string;
  nama_prodi: string;
  jenjang: string;
  deskripsi: string | null;
};

const initialForm = {
  kode: "",
  nama_prodi: "",
  jenjang: "S1",
  deskripsi: "",
};

export default function ProdiPage() {
  const [data, setData] = useState<Prodi[]>([]);
  const [form, setForm] = useState(initialForm);
  const [editId, setEditId] = useState<number | null>(null);
  const [pesan, setPesan] = useState<{ teks: string; tipe: string }>({ teks: "", tipe: "" });
  const [loading, setLoading] = useState(false);

  // READ
  async function loadData() {
    setLoading(true);
    try {
      const response = await fetch("/api/prodi");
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

    fetch("/api/prodi")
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

    const url = editId ? `/api/prodi/${editId}` : "/api/prodi";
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
  function handleEdit(item: Prodi) {
    setForm({
      kode: item.kode,
      nama_prodi: item.nama_prodi,
      jenjang: item.jenjang,
      deskripsi: item.deskripsi ?? "",
    });
    setEditId(item.id);
    setPesan({ teks: "", tipe: "" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // DELETE
  async function handleDelete(id: number, nama: string) {
    const yakin = confirm(`Yakin ingin menghapus program studi "${nama}"?`);
    if (!yakin) return;

    const response = await fetch(`/api/prodi/${id}`, {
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
                  className="fas fa-university mr-2"
                  style={{ color: "var(--color-court-blue)" }}
                />
                Manajemen Data Program Studi
              </h1>
            </div>
            <div className="col-sm-6">
              <ol className="breadcrumb float-sm-right">
                <li className="breadcrumb-item">
                  <Link href="/">Home</Link>
                </li>
                <li className="breadcrumb-item active">Prodi</li>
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
                {editId ? "Edit Program Studi" : "Tambah Program Studi Baru"}
              </h3>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="card-body">
                <div className="row">
                  <div className="col-md-4 form-group">
                    <label>Kode Prodi (maks. 6 karakter)</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Contoh: PTI"
                      maxLength={6}
                      value={form.kode}
                      onChange={(e) => setForm({ ...form, kode: e.target.value })}
                      required
                    />
                  </div>

                  <div className="col-md-5 form-group">
                    <label>Nama Program Studi</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Contoh: Pendidikan Teknologi Informasi"
                      maxLength={50}
                      value={form.nama_prodi}
                      onChange={(e) => setForm({ ...form, nama_prodi: e.target.value })}
                      required
                    />
                  </div>

                  <div className="col-md-3 form-group">
                    <label>Jenjang</label>
                    <select
                      className="form-control"
                      value={form.jenjang}
                      onChange={(e) => setForm({ ...form, jenjang: e.target.value })}
                      required
                    >
                      <option value="D3">D3</option>
                      <option value="S1">S1</option>
                      <option value="S2">S2</option>
                      <option value="S3">S3</option>
                    </select>
                  </div>

                  <div className="col-md-12 form-group">
                    <label>Deskripsi (Opsional)</label>
                    <textarea
                      className="form-control"
                      rows={3}
                      placeholder="Keterangan singkat mengenai program studi..."
                      value={form.deskripsi}
                      onChange={(e) => setForm({ ...form, deskripsi: e.target.value })}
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
                Daftar Program Studi
              </h3>
              <div className="card-tools">
                <span className="badge badge-neutral-blue px-2 py-1">
                  Total: {data.length} Prodi
                </span>
              </div>
            </div>

            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-bordered table-striped table-hover mb-0">
                  <thead className="thead-light">
                    <tr>
                      <th style={{ width: "50px" }} className="text-center">No</th>
                      <th style={{ width: "100px" }}>Kode</th>
                      <th>Nama Program Studi</th>
                      <th style={{ width: "100px" }} className="text-center">Jenjang</th>
                      <th>Deskripsi</th>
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
                          Memuat data program studi...
                        </td>
                      </tr>
                    ) : data.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="text-center py-4 text-muted">
                          Belum ada data program studi.
                        </td>
                      </tr>
                    ) : (
                      data.map((item, index) => (
                        <tr key={item.id}>
                          <td className="text-center">{index + 1}</td>
                          <td
                            className="font-weight-bold"
                            style={{ color: "var(--color-court-blue)" }}
                          >
                            {item.kode}
                          </td>
                          <td>{item.nama_prodi}</td>
                          <td className="text-center">
                            <span className="badge badge-neutral-blue px-2 py-1">
                              {item.jenjang}
                            </span>
                          </td>
                          <td className="text-muted">{item.deskripsi || "-"}</td>
                          <td className="text-center">
                            <div
                              className="d-flex justify-content-center align-items-center flex-nowrap"
                              style={{ gap: "0.35rem" }}
                            >
                              <button
                                type="button"
                                onClick={() => handleEdit(item)}
                                className="btn btn-outline-primary btn-sm"
                                title="Edit Prodi"
                              >
                                <i className="fas fa-edit mr-1" /> Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDelete(item.id, item.nama_prodi)}
                                className="btn btn-danger btn-sm"
                                title="Hapus Prodi"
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
