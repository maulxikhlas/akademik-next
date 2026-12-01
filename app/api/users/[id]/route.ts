import { NextResponse } from "next/server";
import pool from "@/lib/db";
import type { RowDataPacket, ResultSetHeader } from "mysql2";

// GET: Ambil satu user
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    if (!/^[1-9]\d*$/.test(id)) {
      return NextResponse.json({ message: "ID tidak valid" }, { status: 400 });
    }

    const [rows] = await pool.execute<RowDataPacket[]>(
      "SELECT id, username, nama, role FROM users WHERE id = ?",
      [id]
    );

    if (rows.length === 0) {
      return NextResponse.json({ message: "User tidak ditemukan" }, { status: 404 });
    }

    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Gagal mengambil data" }, { status: 500 });
  }
}

// PUT: Edit user
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    if (!/^[1-9]\d*$/.test(id)) {
      return NextResponse.json({ message: "ID tidak valid" }, { status: 400 });
    }

    const body = await request.json();
    const { username, password, nama, role } = body;

    if (!username || !nama || !role) {
      return NextResponse.json(
        { message: "Username, nama, dan role wajib diisi" },
        { status: 400 }
      );
    }

    let result: ResultSetHeader;

    if (password && password.trim() !== "") {
      // Update termasuk password
      const [res] = await pool.execute<ResultSetHeader>(
        "UPDATE users SET username = ?, password = ?, nama = ?, role = ? WHERE id = ?",
        [username.trim(), password, nama.trim(), role.trim(), id]
      );
      result = res;
    } else {
      // Update tanpa ubah password
      const [res] = await pool.execute<ResultSetHeader>(
        "UPDATE users SET username = ?, nama = ?, role = ? WHERE id = ?",
        [username.trim(), nama.trim(), role.trim(), id]
      );
      result = res;
    }

    if (result.affectedRows === 0) {
      return NextResponse.json({ message: "User tidak ditemukan" }, { status: 404 });
    }

    return NextResponse.json({ message: "User berhasil diperbarui" });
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
    return NextResponse.json({ message: "Gagal memperbarui user" }, { status: 500 });
  }
}

// DELETE: Hapus user
export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    if (!/^[1-9]\d*$/.test(id)) {
      return NextResponse.json({ message: "ID tidak valid" }, { status: 400 });
    }

    const [result] = await pool.execute<ResultSetHeader>(
      "DELETE FROM users WHERE id = ?",
      [id]
    );

    if (result.affectedRows === 0) {
      return NextResponse.json({ message: "User tidak ditemukan" }, { status: 404 });
    }

    return NextResponse.json({ message: "User berhasil dihapus" });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Gagal menghapus user" }, { status: 500 });
  }
}

