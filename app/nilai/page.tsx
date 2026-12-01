import Link from "next/link";

interface Nilai {
  tahun: string;
  nim: string;
  nama: string;
  tugas: number;
  uts: number;
  uas: number;
}

const daftarNilai: Nilai[] = [
  {
    tahun: "2026",
    nim: "258320711008",
    nama: "Muhammad Maulana Ikhlas",
    tugas: 90,
    uts: 95,
    uas: 95,
  },
  {
    tahun: "2026",
    nim: "258320711006",
    nama: "Rahimin",
    tugas: 50,
    uts: 70,
    uas: 60,
  },
  {
    tahun: "2026",
    nim: "258320711003",
    nama: "Windu Novelia",
    tugas: 87,
    uts: 85,
    uas: 95,
  },
  {
    tahun: "2026",
    nim: "IF24001",
    nama: "Citra Lestari",
    tugas: 85,
    uts: 88,
    uas: 90,
  },
  {
    tahun: "2026",
    nim: "BD24001",
    nama: "Dimas Saputra",
    tugas: 60,
    uts: 65,
    uas: 60,
  },
  {
    tahun: "2026",
    nim: "IF24002",
    nama: "Eka Wulandari",
    tugas: 75,
    uts: 75,
    uas: 80,
  },
  {
    tahun: "2026",
    nim: "SI24003",
    nama: "Fajar Nugraha",
    tugas: 95,
    uts: 92,
    uas: 90,
  },
];

export default function NilaiPage() {
  return (
    <>
      {/* Content Header */}
      <div className="content-header">
        <div className="container-fluid">
          <div className="row mb-2">
            <div className="col-sm-6">
              <h1 className="m-0 font-weight-bold">
                <i
                  className="fas fa-clipboard-list mr-2"
                  style={{ color: "var(--color-court-blue)" }}
                />
                Data Nilai Mahasiswa
              </h1>
            </div>
            <div className="col-sm-6">
              <ol className="breadcrumb float-sm-right">
                <li className="breadcrumb-item">
                  <Link href="/">Home</Link>
                </li>
                <li className="breadcrumb-item active">Nilai</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="content">
        <div className="container-fluid">
          <div className="card card-primary card-outline">
            <div className="card-header">
              <h3 className="card-title font-weight-bold">
                <i
                  className="fas fa-calculator mr-1"
                  style={{ color: "var(--color-court-blue)" }}
                />
                Rekapitulasi Nilai Akhir Mahasiswa
              </h3>
              <div className="card-tools">
                <span className="badge badge-neutral-blue px-2 py-1">
                  Total: {daftarNilai.length} Mahasiswa
                </span>
              </div>
            </div>

            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-bordered table-striped table-hover mb-0">
                  <thead className="thead-light">
                    <tr>
                      <th style={{ width: "80px" }} className="text-center">Tahun</th>
                      <th style={{ width: "130px" }}>NIM</th>
                      <th>Nama Mahasiswa</th>
                      <th style={{ width: "90px" }} className="text-center">Tugas</th>
                      <th style={{ width: "90px" }} className="text-center">UTS</th>
                      <th style={{ width: "90px" }} className="text-center">UAS</th>
                      <th style={{ width: "120px" }} className="text-center">Nilai Akhir</th>
                      <th style={{ width: "160px" }} className="text-center">Keterangan</th>
                    </tr>
                  </thead>
                  <tbody>
                    {daftarNilai.map((data, index) => {
                      const nilaiAkhir = 0.2 * data.tugas + 0.35 * data.uts + 0.45 * data.uas;

                      let keterangan = "";
                      let badgeClass = "";

                      if (nilaiAkhir >= 85) {
                        keterangan = "Terpuji";
                        badgeClass = "badge-success";
                      } else if (nilaiAkhir >= 65) {
                        keterangan = "Sangat Memuaskan";
                        badgeClass = "badge-info";
                      } else {
                        keterangan = "Ulang Lagi";
                        badgeClass = "badge-danger";
                      }

                      return (
                        <tr key={index}>
                          <td className="text-center text-muted">{data.tahun}</td>
                          <td className="font-weight-bold">{data.nim}</td>
                          <td>{data.nama}</td>
                          <td className="text-center">{data.tugas}</td>
                          <td className="text-center">{data.uts}</td>
                          <td className="text-center">{data.uas}</td>
                          <td className="text-center font-weight-bold text-dark" style={{ fontSize: "1.05rem" }}>
                            {nilaiAkhir.toFixed(2)}
                          </td>
                          <td className="text-center">
                            <span className={`badge ${badgeClass} px-2 py-1`}>
                              {keterangan}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="card-footer text-muted text-sm">
              <i className="fas fa-info-circle mr-1" />
              Formula Nilai Akhir = 20% Tugas + 35% UTS + 45% UAS.
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
