import { NextResponse } from "next/server";
import pool from "@/lib/db";
import type { RowDataPacket } from "mysql2";

export async function GET() {
  try {
    const [[mhs], [prodi], [usr]] = await Promise.all([
      pool.execute<RowDataPacket[]>("SELECT COUNT(*) as total FROM mahasiswa"),
      pool.execute<RowDataPacket[]>("SELECT COUNT(*) as total FROM prodi"),
      pool.execute<RowDataPacket[]>("SELECT COUNT(*) as total FROM users"),
    ]);

    return NextResponse.json({
      mahasiswa: (mhs as RowDataPacket[])[0].total,
      prodi: (prodi as RowDataPacket[])[0].total,
      users: (usr as RowDataPacket[])[0].total,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Gagal mengambil data" }, { status: 500 });
  }
}

