import Link from "next/link";

export default function ProfilePage() {
  return (
    <>
      {/* Content Header */}
      <div className="content-header">
        <div className="container-fluid">
          <div className="row mb-2">
            <div className="col-sm-6">
              <h1 className="m-0 font-weight-bold">
                <i className="fas fa-id-card mr-2 text-primary" />
                Profil Mahasiswa
              </h1>
            </div>
            <div className="col-sm-6">
              <ol className="breadcrumb float-sm-right">
                <li className="breadcrumb-item">
                  <Link href="/">Home</Link>
                </li>
                <li className="breadcrumb-item active">Profil</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="content">
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-md-6 col-lg-5">
              {/* Profile Card */}
              <div className="card card-primary card-outline">
                <div className="card-body box-profile text-center">
                  <div
                    className="profile-user-img img-fluid img-circle bg-primary d-flex align-items-center justify-content-center mx-auto text-white font-weight-bold elevation-2 mb-3"
                    style={{ width: "90px", height: "90px", fontSize: "2rem" }}
                  >
                    MMI
                  </div>

                  <h3 className="profile-username font-weight-bold">
                    Muhammad Maulana Ikhlas
                  </h3>

                  <p className="text-muted">Mahasiswa Aktif</p>

                  <ul className="list-group list-group-unbordered my-3 text-left">
                    <li className="list-group-item">
                      <b>NIM</b>
                      <span className="float-right font-weight-bold text-primary">
                        258320711008
                      </span>
                    </li>
                    <li className="list-group-item">
                      <b>Program Studi</b>
                      <span className="float-right font-weight-bold text-info">
                        Pendidikan Teknologi Informasi
                      </span>
                    </li>
                    <li className="list-group-item">
                      <b>Jenjang</b>
                      <span className="float-right badge badge-success">
                        S1
                      </span>
                    </li>
                    <li className="list-group-item">
                      <b>Status Akademik</b>
                      <span className="float-right badge badge-primary">
                        Aktif
                      </span>
                    </li>
                  </ul>

                  <Link href="/dashboard" className="btn btn-primary btn-block">
                    <i className="fas fa-tachometer-alt mr-1" /> Masuk ke Dashboard
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
