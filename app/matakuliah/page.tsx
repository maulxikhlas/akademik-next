import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import SimpleCrudPage from "@/components/SimpleCrudPage";

export default async function MatakuliahPage() {
  const session = await getSession();
  if (!session) redirect("/login");

  return (
    <SimpleCrudPage
      title="Data Matakuliah"
      itemLabel="Matakuliah"
      apiPath="/api/matakuliah"
      icon="fas fa-book"
      breadcrumb="Matakuliah"
      labelKey="nama"
      fields={[
        {
          name: "kode",
          label: "Kode",
          type: "text",
          placeholder: "Contoh: PTI201",
          colClass: "col-md-4",
        },
        {
          name: "nama",
          label: "Nama Matakuliah",
          type: "text",
          placeholder: "Masukkan nama matakuliah",
          colClass: "col-md-8",
        },
      ]}
      columns={[
        { key: "kode", label: "Kode", isBadge: true },
        { key: "nama", label: "Nama", isBold: true },
      ]}
    />
  );
}
