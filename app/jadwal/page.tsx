import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import pool from "@/lib/db";
import SimpleCrudPage from "@/components/SimpleCrudPage";
import type { RowDataPacket } from "mysql2";

type ProdiRow = RowDataPacket & { nama_prodi: string };

export default async function JadwalPage() {
  const session = await getSession();
  if (!session) redirect("/login");

  const [prodiRows] = await pool.execute<ProdiRow[]>(
    "SELECT nama_prodi FROM prodi ORDER BY nama_prodi ASC"
  );
  const jurusanOptions = prodiRows.map((row) => row.nama_prodi);

  return (
    <SimpleCrudPage
      title="Data Jadwal"
      itemLabel="Jadwal"
      apiPath="/api/jadwal"
      icon="fas fa-calendar-alt"
      breadcrumb="Jadwal"
      labelKey="kode_mk"
      fields={[
        {
          name: "jurusan",
          label: "Jurusan",
          type: "select",
          options: jurusanOptions,
          colClass: "col-md-6",
        },
        {
          name: "kode_mk",
          label: "Kode MK",
          type: "text",
          placeholder: "Contoh: PTI201",
          colClass: "col-md-6",
        },
        {
          name: "hari",
          label: "Hari",
          type: "select",
          options: ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"],
          colClass: "col-md-6",
        },
        {
          name: "jam",
          label: "Jam",
          type: "text",
          placeholder: "Contoh: 08:00-10:00",
          colClass: "col-md-6",
        },
      ]}
      columns={[
        { key: "jurusan", label: "Jurusan" },
        { key: "kode_mk", label: "Kode MK", isBold: true },
        { key: "hari", label: "Hari" },
        { key: "jam", label: "Jam" },
      ]}
    />
  );
}
