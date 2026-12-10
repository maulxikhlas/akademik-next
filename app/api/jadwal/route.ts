import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { getSession } from "@/lib/auth";
import type { RowDataPacket, ResultSetHeader } from "mysql2";

const VALID_HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const [rows] = await pool.execute<RowDataPacket[]>(
      "SELECT id, jurusan, kode_mk, hari, jam FROM jadwal ORDER BY jurusan ASC, id DESC"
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
    const jurusan = typeof body?.jurusan === "string" ? body.jurusan.trim() : "";
    const kode_mk = typeof body?.kode_mk === "string" ? body.kode_mk.trim() : "";
    const hari = typeof body?.hari === "string" ? body.hari.trim() : "";
    const jam = typeof body?.jam === "string" ? body.jam.trim() : "";

    if (!jurusan || !kode_mk || !hari || !jam) {
      return NextResponse.json(
        { message: "Semua field wajib diisi" },
        { status: 400 }
      );
    }

    const [prodiRows] = await pool.execute<RowDataPacket[]>(
      "SELECT id FROM prodi WHERE nama_prodi = ? LIMIT 1",
      [jurusan]
    );
    if (prodiRows.length === 0) {
      return NextResponse.json({ message: "Jurusan tidak valid" }, { status: 400 });
    }

    if (!VALID_HARI.includes(hari)) {
      return NextResponse.json({ message: "Hari tidak valid" }, { status: 400 });
    }

    const [result] = await pool.execute<ResultSetHeader>(
      "INSERT INTO jadwal (jurusan, kode_mk, hari, jam) VALUES (?, ?, ?, ?)",
      [jurusan, kode_mk, hari, jam]
    );

    return NextResponse.json(
      { message: "Data jadwal berhasil ditambahkan", id: result.insertId },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Gagal menambahkan data" }, { status: 500 });
  }
}
