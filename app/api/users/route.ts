import { NextResponse } from "next/server";
import pool from "@/lib/db";
import bcrypt from "bcryptjs";
import { getSession } from "@/lib/auth";
import type { RowDataPacket, ResultSetHeader } from "mysql2";

const VALID_ROLES = ["admin", "user"];

async function requireAdmin() {
  const session = await getSession();
  if (!session) {
    return {
      error: NextResponse.json({ message: "Unauthorized" }, { status: 401 }),
    };
  }
  if (session.role !== "admin") {
    return {
      error: NextResponse.json(
        { message: "Hanya admin yang boleh mengelola user" },
        { status: 403 }
      ),
    };
  }
  return { session };
}

// GET: Daftar semua user (tanpa password), urut id DESC
export async function GET() {
  const auth = await requireAdmin();
  if ("error" in auth) return auth.error;

  try {
    const [rows] = await pool.execute<RowDataPacket[]>(
      "SELECT id, nama, email, role FROM users ORDER BY id DESC"
    );
    return NextResponse.json(rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Gagal mengambil data" }, { status: 500 });
  }
}

// POST: Tambah user baru
export async function POST(request: Request) {
  const auth = await requireAdmin();
  if ("error" in auth) return auth.error;

  try {
    const body = await request.json();
    const { nama, email, password, role } = body;

    if (!nama || !email || !password || !role) {
      return NextResponse.json(
        { message: "Semua field wajib diisi" },
        { status: 400 }
      );
    }

    const cleanRole = String(role).trim();
    if (!VALID_ROLES.includes(cleanRole)) {
      return NextResponse.json(
        { message: "Role hanya boleh admin atau user" },
        { status: 400 }
      );
    }

    const hashPassword = await bcrypt.hash(String(password), 12);

    const [result] = await pool.execute<ResultSetHeader>(
      "INSERT INTO users (nama, email, password, role) VALUES (?, ?, ?, ?)",
      [String(nama).trim(), String(email).trim(), hashPassword, cleanRole]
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
        { message: "Email sudah digunakan, pilih email lain" },
        { status: 409 }
      );
    }
    return NextResponse.json({ message: "Gagal menambahkan user" }, { status: 500 });
  }
}
