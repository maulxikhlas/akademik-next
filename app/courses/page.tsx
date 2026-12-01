import Link from "next/link";

type Course = {
  code: string;
  name: string;
  sks: number;
  lecturer: string;
};

const courses: Course[] = [
  {
    code: "PTI201",
    name: "Pemrograman Berorientasi Objek",
    sks: 3,
    lecturer: "Amuharnis, M.Kom",
  },
  {
    code: "PTI202",
    name: "Pengembangan Web Modern",
    sks: 3,
    lecturer: "Amuharnis, M.Kom",
  },
  {
    code: "PTI203",
    name: "Basis Data & ORM",
    sks: 3,
    lecturer: "Tim Dosen PTI",
  },
];

export default function CoursesPage() {
  return (
    <>
      {/* Content Header */}
      <div className="content-header">
        <div className="container-fluid">
          <div className="row mb-2">
            <div className="col-sm-6">
              <h1 className="m-0 font-weight-bold">
                <i className="fas fa-book-open mr-2 text-info" />
                Daftar Mata Kuliah
              </h1>
            </div>
            <div className="col-sm-6">
              <ol className="breadcrumb float-sm-right">
                <li className="breadcrumb-item">
                  <Link href="/">Home</Link>
                </li>
                <li className="breadcrumb-item active">Mata Kuliah</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="content">
        <div className="container-fluid">
          <div className="card card-info card-outline">
            <div className="card-header">
              <h3 className="card-title font-weight-bold">
                <i className="fas fa-calendar-alt mr-1" />
                Mata Kuliah Semester Berjalan
              </h3>
              <div className="card-tools">
                <span className="badge badge-info">
                  Total: {courses.length} Mata Kuliah
                </span>
              </div>
            </div>

            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-bordered table-striped table-hover mb-0">
                  <thead className="thead-light">
                    <tr>
                      <th style={{ width: "120px" }}>Kode MK</th>
                      <th>Nama Mata Kuliah</th>
                      <th style={{ width: "100px" }} className="text-center">SKS</th>
                      <th>Dosen Pengampu</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses.map((course) => (
                      <tr key={course.code}>
                        <td className="font-weight-bold text-info">{course.code}</td>
                        <td className="font-weight-bold">{course.name}</td>
                        <td className="text-center">
                          <span className="badge badge-secondary px-2 py-1">
                            {course.sks} SKS
                          </span>
                        </td>
                        <td>{course.lecturer}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="card-footer text-muted text-sm">
              <i className="fas fa-info-circle mr-1" />
              Menampilkan {courses.length} mata kuliah aktif semester ini.
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
