import Link from "next/link";

interface Mahasiswa {
  nim: string;
  nama: string;
  programStudi: string;
  semester: number;
  ipk: number;
  jenisKelamin: string;
}

const daftarMahasiswa: Mahasiswa[] = [
  {
    nim: "258320711008",
    nama: "Muhammad Maulana Ikhlas",
    programStudi: "Pendidikan Teknologi Informasi",
    semester: 3,
    ipk: 4.00,
    jenisKelamin: "Laki-laki",
  },
  {
    nim: "258320711006",
    nama: "Rahimin",
    programStudi: "Pendidikan Teknologi Informasi",
    semester: 3,
    ipk: 3.50,
    jenisKelamin: "Laki-laki",
  },
  {
    nim: "258320711004",
    nama: "Windu Novelia",
    programStudi: "Pendidikan Teknologi Informasi",
    semester: 3,
    ipk: 3.60,
    jenisKelamin: "Perempuan",
  },
  {
    nim: "258320711003",
    nama: "Dina Gusva Riani",
    programStudi: "Pendidikan Teknologi Informasi",
    semester: 3,
    ipk: 3.88,
    jenisKelamin: "Perempuan",
  },
  {
    nim: "BD24001",
    nama: "Dimas Saputra",
    programStudi: "Bisnis Digital",
    semester: 3,
    ipk: 3.45,
    jenisKelamin: "Laki-laki",
  },
  {
    nim: "IF24002",
    nama: "Eka Wulandari",
    programStudi: "Informatika",
    semester: 3,
    ipk: 3.20,
    jenisKelamin: "Perempuan",
  },
  {
    nim: "SI24003",
    nama: "Fajar Nugraha",
    programStudi: "Sistem Informasi",
    semester: 5,
    ipk: 3.90,
    jenisKelamin: "Laki-laki",
  },
];

export default function StudentsPage() {
  return (
    <>
      {/* Content Header */}
      <div className="content-header">
        <div className="container-fluid">
          <div className="row mb-2">
            <div className="col-sm-6">
              <h1 className="m-0 font-weight-bold">
                <i className="fas fa-users mr-2 text-primary" />
                Daftar Mahasiswa Terdaftar
              </h1>
            </div>
            <div className="col-sm-6">
              <ol className="breadcrumb float-sm-right">
                <li className="breadcrumb-item">
                  <Link href="/">Home</Link>
                </li>
                <li className="breadcrumb-item active">Students</li>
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
                <i className="fas fa-table mr-1" />
                Data Mahasiswa (Akademik)
              </h3>
              <div className="card-tools">
                <span className="badge badge-primary">
                  Total: {daftarMahasiswa.length} Mahasiswa
                </span>
              </div>
            </div>

            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-bordered table-striped table-hover mb-0">
                  <thead className="thead-light">
                    <tr>
                      <th style={{ width: "130px" }}>NIM</th>
                      <th>Nama Mahasiswa</th>
                      <th>Program Studi</th>
                      <th style={{ width: "90px" }} className="text-center">Semester</th>
                      <th style={{ width: "100px" }} className="text-center">IPK</th>
                      <th style={{ width: "130px" }} className="text-center">Jenis Kelamin</th>
                      <th style={{ width: "150px" }} className="text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {daftarMahasiswa.map((mhs) => (
                      <tr key={mhs.nim}>
                        <td className="font-weight-bold">{mhs.nim}</td>
                        <td>{mhs.nama}</td>
                        <td>
                          <span className="badge badge-info">{mhs.programStudi}</span>
                        </td>
                        <td className="text-center">{mhs.semester}</td>
                        <td className="text-center font-weight-bold">
                          <span
                            className={`badge ${
                              mhs.ipk >= 3.75
                                ? "badge-success"
                                : mhs.ipk >= 3.50
                                ? "badge-info"
                                : "badge-warning"
                            } px-2 py-1`}
                          >
                            {mhs.ipk.toFixed(2)}
                          </span>
                        </td>
                        <td className="text-center">
                          <span
                            className={`badge ${
                              mhs.jenisKelamin.toLowerCase() === "laki-laki"
                                ? "badge-primary"
                                : "badge-danger"
                            }`}
                          >
                            {mhs.jenisKelamin}
                          </span>
                        </td>
                        <td className="text-center">
                          <span
                            className={`badge ${
                              mhs.ipk >= 3.50 ? "badge-success" : "badge-danger"
                            }`}
                          >
                            {mhs.ipk >= 3.50 ? "Memenuhi" : "Perlu Peningkatan"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="card-footer text-muted text-sm">
              <i className="fas fa-info-circle mr-1" />
              Menampilkan {daftarMahasiswa.length} data mahasiswa terdaftar.
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
