import { NextResponse } from "next/server";
import pool from "@/lib/db";
import type { RowDataPacket, ResultSetHeader } from "mysql2";

// Seed admin user jika tabel users kosong
export async function GET() {
  try {
    const [rows] = await pool.execute<RowDataPacket[]>(
      "SELECT COUNT(*) as c FROM users"
    );
    const count = rows[0].c as number;

    if (count === 0) {
      await pool.execute<ResultSetHeader>(
        "INSERT INTO users (username, password, nama, role) VALUES (?, ?, ?, ?)",
        ["admin", "admin123", "Administrator", "admin"]
      );
      return NextResponse.json({ message: "Admin seeded" });
    }

    return NextResponse.json({ message: "Users already exist", count });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Gagal seed" }, { status: 500 });
  }
}

