import { redirect } from "next/navigation";
import Link from "next/link";
import { getSession } from "@/lib/auth";
import pool from "@/lib/db";
import type { RowDataPacket } from "mysql2";

type CountRow = RowDataPacket & { total: number };
type ProdiCountRow = RowDataPacket & { prodi: string; total: number };

export default async function LaporanPage() {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const [
    [mhsRows],
    [prodiRows],
    [userRows],
    [dosenRows],
    [mkRows],
    [jadwalRows],
    [mhsPerProdiRows],
  ] = await Promise.all([
    pool.execute<CountRow[]>("SELECT COUNT(*) AS total FROM mahasiswa"),
    pool.execute<CountRow[]>("SELECT COUNT(*) AS total FROM prodi"),
    pool.execute<CountRow[]>("SELECT COUNT(*) AS total FROM users"),
    pool.execute<CountRow[]>("SELECT COUNT(*) AS total FROM dosen"),
    pool.execute<CountRow[]>("SELECT COUNT(*) AS total FROM matakuliah"),
    pool.execute<CountRow[]>("SELECT COUNT(*) AS total FROM jadwal"),
    pool.execute<ProdiCountRow[]>(
      "SELECT prodi, COUNT(*) AS total FROM mahasiswa GROUP BY prodi ORDER BY total DESC, prodi ASC"
    ),
  ]);

  const summary = [
    {
      label: "Jumlah Mahasiswa",
      total: mhsRows[0]?.total ?? 0,
      icon: "fas fa-user-graduate",
      highlight: true,
    },
    {
      label: "Jumlah Program Studi",
      total: prodiRows[0]?.total ?? 0,
      icon: "fas fa-university",
      highlight: false,
    },
    {
      label: "Jumlah User",
      total: userRows[0]?.total ?? 0,
      icon: "fas fa-users",
      highlight: false,
    },
    {
      label: "Jumlah Dosen",
      total: dosenRows[0]?.total ?? 0,
      icon: "fas fa-chalkboard-teacher",
      highlight: false,
    },
    {
      label: "Jumlah Matakuliah",
      total: mkRows[0]?.total ?? 0,
      icon: "fas fa-book",
      highlight: false,
    },
    {
      label: "Jumlah Jadwal",
      total: jadwalRows[0]?.total ?? 0,
      icon: "fas fa-calendar-alt",
      highlight: false,
    },
  ];

  return (
    <>
      <div className="content-header">
        <div className="container-fluid">
          <div className="row mb-2">
            <div className="col-sm-6">
              <h1 className="m-0 font-weight-bold">
                <i
                  className="fas fa-chart-bar mr-2"
                  style={{ color: "var(--color-court-blue)" }}
                />
                Laporan Ringkasan Akademik
              </h1>
            </div>
            <div className="col-sm-6">
              <ol className="breadcrumb float-sm-right">
                <li className="breadcrumb-item">
                  <Link href="/dashboard">Dashboard</Link>
                </li>
                <li className="breadcrumb-item active">Laporan</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      <section className="content">
        <div className="container-fluid">
          <div className="row">
            {summary.map((item) => (
              <div key={item.label} className="col-12 col-sm-6 col-md-4 mb-3">
                <div
                  className="info-box h-100 mb-0"
                  style={{
                    backgroundColor: "var(--color-surface)",
                    border: "1px solid var(--color-border)",
                    borderTop: "3px solid var(--color-court-blue)",
                    borderRadius: "var(--radius-card)",
                  }}
                >
                  <span
                    className="info-box-icon"
                    style={{
                      backgroundColor: item.highlight
                        ? "var(--color-accent)"
                        : "var(--color-court-blue-tint)",
                      color: item.highlight
                        ? "var(--color-on-accent)"
                        : "var(--color-court-blue)",
                      borderRadius: "var(--radius-control)",
                    }}
                  >
                    <i className={item.icon} />
                  </span>
                  <div className="info-box-content">
                    <span
                      className="info-box-text text-uppercase font-weight-bold"
                      style={{
                        color: "var(--color-ink-muted)",
                        fontSize: "0.78rem",
                      }}
                    >
                      {item.label}
                    </span>
                    <span
                      className="info-box-number"
                      style={{
                        fontSize: "1.6rem",
                        color: "var(--color-ink)",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {item.total}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="card card-outline card-primary mt-2">
            <div className="card-header">
              <h3 className="card-title font-weight-bold">
                <i
                  className="fas fa-table mr-1"
                  style={{ color: "var(--color-court-blue)" }}
                />
                Jumlah Mahasiswa per Program Studi
              </h3>
              <div className="card-tools">
                <span className="badge badge-neutral-blue px-2 py-1">
                  Total Prodi: {mhsPerProdiRows.length}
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
                      <th>Program Studi</th>
                      <th style={{ width: "180px" }} className="text-center">
                        Jumlah Mahasiswa
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {mhsPerProdiRows.length === 0 ? (
                      <tr>
                        <td colSpan={3} className="text-center py-4 text-muted">
                          Belum ada data mahasiswa.
                        </td>
                      </tr>
                    ) : (
                      mhsPerProdiRows.map((row, idx) => (
                        <tr key={row.prodi || idx}>
                          <td className="text-center">{idx + 1}</td>
                          <td className="font-weight-bold">
                            {row.prodi || "(Belum dipilih)"}
                          </td>
                          <td className="text-center">
                            <span className="badge badge-neutral-blue px-2 py-1">
                              {row.total} Mahasiswa
                            </span>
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
