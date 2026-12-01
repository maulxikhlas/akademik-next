import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Content Header */}
      <div className="content-header">
        <div className="container-fluid">
          <div className="row mb-2">
            <div className="col-sm-6">
              <h1 className="m-0 font-weight-bold">
                <i className="fas fa-home mr-2 text-primary" />
                Sistem Informasi Akademik
              </h1>
            </div>
            <div className="col-sm-6">
              <ol className="breadcrumb float-sm-right">
                <li className="breadcrumb-item active">Home</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="content">
        <div className="container-fluid">
          {/* Welcome Banner */}
          <div className="callout callout-info elevation-1">
            <h5>
              <i className="fas fa-info-circle mr-1" /> Selamat Datang di AkademikNext!
            </h5>
            <p className="mb-0">
              Sistem Informasi Akademik berbasis web terintegrasi dengan template AdminLTE v3.
              Kelola data mahasiswa, program studi, nilai, dan pengguna sistem dengan mudah.
            </p>
          </div>

          {/* Small Boxes (Statistik) */}
          <div className="row">
            <div className="col-lg-3 col-6">
              <div className="small-box bg-info">
                <div className="inner">
                  <h3>120</h3>
                  <p>Total Mahasiswa</p>
                </div>
                <div className="icon">
                  <i className="fas fa-user-graduate" />
                </div>
                <Link href="/mahasiswa" className="small-box-footer">
                  Lihat Data <i className="fas fa-arrow-circle-right ml-1" />
                </Link>
              </div>
            </div>

            <div className="col-lg-3 col-6">
              <div className="small-box bg-success">
                <div className="inner">
                  <h3>3</h3>
                  <p>Program Studi</p>
                </div>
                <div className="icon">
                  <i className="fas fa-university" />
                </div>
                <Link href="/prodi" className="small-box-footer">
                  Lihat Data <i className="fas fa-arrow-circle-right ml-1" />
                </Link>
              </div>
            </div>

            <div className="col-lg-3 col-6">
              <div className="small-box bg-warning">
                <div className="inner">
                  <h3>8</h3>
                  <p>Total Mata Kuliah</p>
                </div>
                <div className="icon">
                  <i className="fas fa-book-open" />
                </div>
                <Link href="/courses" className="small-box-footer">
                  Lihat Data <i className="fas fa-arrow-circle-right ml-1" />
                </Link>
              </div>
            </div>

            <div className="col-lg-3 col-6">
              <div className="small-box bg-danger">
                <div className="inner">
                  <h3>Aktif</h3>
                  <p>Status Akademik</p>
                </div>
                <div className="icon">
                  <i className="fas fa-check-circle" />
                </div>
                <Link href="/nilai" className="small-box-footer">
                  Lihat Nilai <i className="fas fa-arrow-circle-right ml-1" />
                </Link>
              </div>
            </div>
          </div>

          {/* Cards Baris Bawah */}
          <div className="row">
            <div className="col-md-6">
              <div className="card card-primary card-outline">
                <div className="card-header">
                  <h3 className="card-title font-weight-bold">
                    <i className="fas fa-university mr-2 text-primary" />
                    Informasi Akademik
                  </h3>
                </div>
                <div className="card-body">
                  <p>
                    Portal akademik ini menyediakan layanan informasi perkuliahan, pengelolaan kurikulum,
                    rekapitulasi nilai, serta pendataan program studi secara tersentralisasi.
                  </p>
                  <ul className="list-unstyled mb-0">
                    <li className="mb-2">
                      <i className="fas fa-check text-success mr-2" />
                      Manajemen data mahasiswa &amp; program studi lengkap (CRUD).
                    </li>
                    <li className="mb-2">
                      <i className="fas fa-check text-success mr-2" />
                      Perhitungan nilai akhir (Tugas, UTS, UAS) secara otomatis.
                    </li>
                    <li>
                      <i className="fas fa-check text-success mr-2" />
                      Panel administrasi berbasis autentikasi aman.
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card card-secondary card-outline">
                <div className="card-header">
                  <h3 className="card-title font-weight-bold">
                    <i className="fas fa-bolt mr-2 text-warning" />
                    Akses Cepat
                  </h3>
                </div>
                <div className="card-body">
                  <p>Pilih menu navigasi untuk mengelola data sistem:</p>
                  <div className="d-flex flex-wrap">
                    <Link href="/mahasiswa" className="btn btn-primary mr-2 mb-2">
                      <i className="fas fa-user-graduate mr-1" /> Mahasiswa (CRUD)
                    </Link>
                    <Link href="/prodi" className="btn btn-success mr-2 mb-2">
                      <i className="fas fa-university mr-1" /> Program Studi (CRUD)
                    </Link>
                    <Link href="/nilai" className="btn btn-warning mr-2 mb-2">
                      <i className="fas fa-clipboard-list mr-1" /> Nilai Mahasiswa
                    </Link>
                    <Link href="/courses" className="btn btn-info mr-2 mb-2">
                      <i className="fas fa-book mr-1" /> Mata Kuliah
                    </Link>
                    <Link href="/students" className="btn btn-secondary mr-2 mb-2">
                      <i className="fas fa-table mr-1" /> Daftar Mahasiswa
                    </Link>
                    <Link href="/profile" className="btn btn-outline-dark mb-2">
                      <i className="fas fa-id-card mr-1" /> Profil Pengembang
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
