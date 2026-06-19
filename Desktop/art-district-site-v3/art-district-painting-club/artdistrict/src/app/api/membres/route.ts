import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function GET() {
  try {
    const [rows] = await pool.query(
      "SELECT id, prenom, nom, email, telephone, formule, statut, created_at FROM membres ORDER BY created_at DESC"
    );
    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Erreur serveur" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { prenom, nom, email, telephone, password, formule } = await req.json();
    const bcrypt = await import("bcryptjs");
    const hash = await bcrypt.hash(password, 10);
    const [result]: any = await pool.query(
      "INSERT INTO membres (prenom, nom, email, telephone, password_hash, formule, statut) VALUES (?,?,?,?,?,'découverte','actif')",
      [prenom, nom, email, telephone, hash]
    );
    return NextResponse.json({ success: true, id: result.insertId }, { status: 201 });
  } catch (error: any) {
    if (error.code === "ER_DUP_ENTRY") {
      return NextResponse.json({ success: false, message: "Email déjà utilisé" }, { status: 409 });
    }
    return NextResponse.json({ success: false, message: "Erreur serveur" }, { status: 500 });
  }
}
