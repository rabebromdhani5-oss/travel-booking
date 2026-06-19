import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function GET() {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM evenements WHERE date_heure >= NOW() AND statut='publié' ORDER BY date_heure ASC"
    );
    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Erreur serveur" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { titre, description, date_heure, lieu, places_max, prix, type } = await req.json();
    const [result]: any = await pool.query(
      "INSERT INTO evenements (titre, description, date_heure, lieu, places_max, places_restantes, prix, type, statut) VALUES (?,?,?,?,?,?,?,?,'brouillon')",
      [titre, description, date_heure, lieu, places_max, places_max, prix || 0, type]
    );
    return NextResponse.json({ success: true, id: result.insertId }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Erreur serveur" }, { status: 500 });
  }
}
