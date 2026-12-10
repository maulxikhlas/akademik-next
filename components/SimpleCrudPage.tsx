"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export type FieldConfig = {
  name: string;
  label: string;
  type: "text" | "select";
  placeholder?: string;
  options?: string[];
  colClass?: string;
};

export type ColumnConfig = {
  key: string;
  label: string;
  isBold?: boolean;
  isBadge?: boolean;
};

type SimpleCrudPageProps = {
  title: string;
  itemLabel: string;
  apiPath: string;
  icon: string;
  breadcrumb: string;
  fields: FieldConfig[];
  columns: ColumnConfig[];
  labelKey: string;
};

type RowItem = Record<string, string | number> & { id: number };

function buildInitialForm(fields: FieldConfig[]) {
  const obj: Record<string, string> = {};
  for (const f of fields) {
    obj[f.name] = "";
  }
  return obj;
}

export default function SimpleCrudPage({
  title,
  itemLabel,
  apiPath,
  icon,
  breadcrumb,
  fields,
  columns,
  labelKey,
}: SimpleCrudPageProps) {
  const [items, setItems] = useState<RowItem[]>([]);
  const [form, setForm] = useState<Record<string, string>>(() =>
    buildInitialForm(fields)
  );
  const [pesan, setPesan] = useState<{ teks: string; tipe: string }>({
    teks: "",
    tipe: "",
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  async function loadData() {
    setLoading(true);
    try {
      const res = await fetch(apiPath);
      const data = await res.json();
      if (res.ok) {
        setItems(data);
      } else {
        setPesan({
          teks: data.message || "Gagal mengambil data",
          tipe: "danger",
        });
      }
    } catch {
      setPesan({ teks: "Gagal terhubung ke server", tipe: "danger" });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let batal = false;

    fetch(apiPath)
      .then(async (res) => {
        const data = await res.json();
        if (batal) return;
        if (res.ok) {
          setItems(data);
        } else {
          setPesan({
            teks: data.message || "Gagal mengambil data",
            tipe: "danger",
          });
        }
      })
      .catch(() => {
        if (!batal) {
          setPesan({ teks: "Gagal terhubung ke server", tipe: "danger" });
        }
      })
      .finally(() => {
        if (!batal) setLoading(false);
      });

    return () => {
      batal = true;
    };
  }, [apiPath]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setPesan({ teks: "", tipe: "" });

    try {
      const res = await fetch(apiPath, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (res.ok) {
        setForm(buildInitialForm(fields));
        setPesan({
          teks: data.message || "Data berhasil ditambahkan",
          tipe: "success",
        });
        loadData();
      } else {
        setPesan({
          teks: data.message || "Gagal menambahkan data",
          tipe: "danger",
        });
      }
    } catch {
      setPesan({ teks: "Gagal terhubung ke server", tipe: "danger" });
    } finally {
      setSubmitting(false);
    }

    setTimeout(() => setPesan({ teks: "", tipe: "" }), 4000);
  }

  async function handleDelete(id: number, itemLabelVal: string) {
    if (
      !confirm(
        `Yakin ingin menghapus ${itemLabel.toLowerCase()} "${itemLabelVal}"?`
      )
    ) {
      return;
    }

    try {
      const res = await fetch(`${apiPath}/${id}`, { method: "DELETE" });
      const data = await res.json();

      if (res.ok) {
        setPesan({
          teks: data.message || "Data berhasil dihapus",
          tipe: "success",
        });
        loadData();
      } else {
        setPesan({
          teks: data.message || "Gagal menghapus data",
          tipe: "danger",
        });
      }
    } catch {
      setPesan({ teks: "Gagal terhubung ke server", tipe: "danger" });
    }

    setTimeout(() => setPesan({ teks: "", tipe: "" }), 4000);
  }

  const colSpanCount = columns.length + 2;

  return (
    <>
      <div className="content-header">
        <div className="container-fluid">
          <div className="row mb-2">
            <div className="col-sm-6">
              <h1 className="m-0 font-weight-bold">
                <i
                  className={`${icon} mr-2`}
                  style={{ color: "var(--color-court-blue)" }}
                />
                {title}
              </h1>
            </div>
            <div className="col-sm-6">
              <ol className="breadcrumb float-sm-right">
                <li className="breadcrumb-item">
                  <Link href="/dashboard">Dashboard</Link>
                </li>
                <li className="breadcrumb-item active">{breadcrumb}</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      <section className="content">
        <div className="container-fluid">
          {pesan.teks && (
            <div
              className={`alert alert-${pesan.tipe} alert-dismissible fade show`}
              role="alert"
            >
              <i
                className={`fas fa-${
                  pesan.tipe === "success"
                    ? "check-circle"
                    : "exclamation-triangle"
                } mr-2`}
              />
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
                <i
                  className="fas fa-plus-circle mr-1"
                  style={{ color: "var(--color-court-blue)" }}
                />
                Tambah {itemLabel}
              </h3>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="card-body">
                <div className="row">
                  {fields.map((field) => (
                    <div
                      key={field.name}
                      className={`${field.colClass || "col-md-6"} form-group`}
                    >
                      <label
                        htmlFor={`field-${field.name}`}
                        className="font-weight-bold"
                      >
                        {field.label}
                      </label>
                      {field.type === "select" ? (
                        <select
                          id={`field-${field.name}`}
                          className="form-control"
                          value={form[field.name] ?? ""}
                          onChange={(e) =>
                            setForm({ ...form, [field.name]: e.target.value })
                          }
                          required
                        >
                          <option value="">-- Pilih {field.label} --</option>
                          {(field.options || []).map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          id={`field-${field.name}`}
                          type="text"
                          className="form-control"
                          placeholder={field.placeholder || ""}
                          value={form[field.name] ?? ""}
                          onChange={(e) =>
                            setForm({ ...form, [field.name]: e.target.value })
                          }
                          required
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div className="card-footer">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={submitting}
                >
                  <i className="fas fa-save mr-1" />
                  {submitting ? "Menyimpan..." : "Simpan Data"}
                </button>
              </div>
            </form>
          </div>

          <div className="card card-outline card-primary">
            <div className="card-header">
              <h3 className="card-title font-weight-bold">
                <i
                  className="fas fa-list mr-1"
                  style={{ color: "var(--color-court-blue)" }}
                />
                Daftar {itemLabel}
              </h3>
              <div className="card-tools">
                <span className="badge badge-neutral-blue px-2 py-1">
                  Total: {items.length}
                </span>
              </div>
            </div>

            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-bordered table-striped table-hover mb-0">
                  <thead className="thead-light">
                    <tr>
                      <th style={{ width: "60px" }} className="text-center">
                        No
                      </th>
                      {columns.map((col) => (
                        <th key={col.key}>{col.label}</th>
                      ))}
                      <th
                        style={{ width: "120px", whiteSpace: "nowrap" }}
                        className="text-center"
                      >
                        Aksi
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan={colSpanCount} className="text-center py-4">
                          <i className="fas fa-spinner fa-spin mr-2" />
                          Memuat data...
                        </td>
                      </tr>
                    ) : items.length === 0 ? (
                      <tr>
                        <td
                          colSpan={colSpanCount}
                          className="text-center py-4 text-muted"
                        >
                          Belum ada data {itemLabel.toLowerCase()}.
                        </td>
                      </tr>
                    ) : (
                      items.map((item, idx) => (
                        <tr key={item.id}>
                          <td className="text-center">{idx + 1}</td>
                          {columns.map((col) => (
                            <td
                              key={col.key}
                              className={col.isBold ? "font-weight-bold" : ""}
                            >
                              {col.isBadge ? (
                                <span className="badge badge-neutral-blue px-2 py-1">
                                  {String(item[col.key] ?? "")}
                                </span>
                              ) : (
                                String(item[col.key] ?? "")
                              )}
                            </td>
                          ))}
                          <td className="text-center">
                            <button
                              type="button"
                              className="btn btn-danger btn-sm"
                              onClick={() =>
                                handleDelete(
                                  item.id,
                                  String(item[labelKey] ?? item.id)
                                )
                              }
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
          </div>
        </div>
      </section>
    </>
  );
}
