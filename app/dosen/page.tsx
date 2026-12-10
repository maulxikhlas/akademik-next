import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import SimpleCrudPage from "@/components/SimpleCrudPage";

export default async function DosenPage() {
  const session = await getSession();
  if (!session) redirect("/login");

  return (
    <SimpleCrudPage
      title="Data Dosen"
      itemLabel="Dosen"
      apiPath="/api/dosen"
      icon="fas fa-chalkboard-teacher"
      breadcrumb="Dosen"
      labelKey="nama"
      fields={[
        {
          name: "nidk",
          label: "NIDK",
          type: "text",
          placeholder: "Masukkan NIDK dosen",
          colClass: "col-md-5",
        },
        {
          name: "nama",
          label: "Nama Dosen",
          type: "text",
          placeholder: "Masukkan nama lengkap dosen",
          colClass: "col-md-7",
        },
      ]}
      columns={[
        { key: "nidk", label: "NIDK", isBadge: true },
        { key: "nama", label: "Nama", isBold: true },
      ]}
    />
  );
}
