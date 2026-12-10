import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import SimpleCrudPage from "@/components/SimpleCrudPage";

export default async function JadwalPage() {
  const session = await getSession();
  if (!session) redirect("/login");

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
          options: ["Pendidikan Teknik Informatika", "Sistem Informasi"],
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
        { key: "jurusan", label: "Jurusan", isBadge: true },
        { key: "kode_mk", label: "Kode MK", isBold: true },
        { key: "hari", label: "Hari" },
        { key: "jam", label: "Jam" },
      ]}
    />
  );
}
