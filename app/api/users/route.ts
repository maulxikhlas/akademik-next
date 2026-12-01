import { NextResponse } from "next/server";
import pool from "@/lib/db";
import type { RowDataPacket, ResultSetHeader } from "mysql2";

// GET: Daftar semua user (tanpa password)
export async function GET() {
  try {
    const [rows] = await pool.execute<RowDataPacket[]>(
      "SELECT id, username, nama, role FROM users ORDER BY id ASC"
    );
    return NextResponse.json(rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Gagal mengambil data" }, { status: 500 });
  }
}

// POST: Tambah user baru
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { username, password, nama, role } = body;

    if (!username || !password || !nama || !role) {
      return NextResponse.json(
        { message: "Semua field wajib diisi" },
        { status: 400 }
      );
    }

    const [result] = await pool.execute<ResultSetHeader>(
      "INSERT INTO users (username, password, nama, role) VALUES (?, ?, ?, ?)",
      [username.trim(), password, nama.trim(), role.trim()]
    );

    return NextResponse.json(
      { message: "User berhasil ditambahkan", id: result.insertId },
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
      return NextResponse.json(
        { message: "Username sudah digunakan, pilih username lain" },
        { status: 409 }
      );
    }
    return NextResponse.json({ message: "Gagal menambahkan user" }, { status: 500 });
  }
}

