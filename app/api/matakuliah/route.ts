import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { getSession } from "@/lib/auth";
import type { RowDataPacket, ResultSetHeader } from "mysql2";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const [rows] = await pool.execute<RowDataPacket[]>(
      "SELECT id, kode, nama FROM matakuliah ORDER BY id DESC"
    );
    return NextResponse.json(rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Gagal mengambil data" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const kode = typeof body?.kode === "string" ? body.kode.trim() : "";
    const nama = typeof body?.nama === "string" ? body.nama.trim() : "";

    if (!kode || !nama) {
      return NextResponse.json(
        { message: "Kode dan nama wajib diisi" },
        { status: 400 }
      );
    }

    const [result] = await pool.execute<ResultSetHeader>(
      "INSERT INTO matakuliah (kode, nama) VALUES (?, ?)",
      [kode, nama]
    );

    return NextResponse.json(
      { message: "Data matakuliah berhasil ditambahkan", id: result.insertId },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error(error);
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      (error as { code: string }).code === "ER_DUP_ENTRY"
    ) {
      return NextResponse.json({ message: "Data sudah ada" }, { status: 409 });
    }
    return NextResponse.json({ message: "Gagal menambahkan data" }, { status: 500 });
  }
}
