import { handleSimpleDelete } from "@/lib/simple-crud-api";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  return handleSimpleDelete(params, "matakuliah");
}
