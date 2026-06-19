import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();
    const [rows]: any = await pool.query(
      "SELECT * FROM membres WHERE email = ? AND statut = 'actif'",
      [email]
    );
    if (!rows[0]) {
      return NextResponse.json({ success: false, message: "Identifiants invalides" }, { status: 401 });
    }
    const bcrypt = await import("bcryptjs");
    const valid = await bcrypt.compare(password, rows[0].password_hash);
    if (!valid) {
      return NextResponse.json({ success: false, message: "Identifiants invalides" }, { status: 401 });
    }
    const { password_hash, ...membre } = rows[0];
    return NextResponse.json({ success: true, membre });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Erreur serveur" }, { status: 500 });
  }
}
