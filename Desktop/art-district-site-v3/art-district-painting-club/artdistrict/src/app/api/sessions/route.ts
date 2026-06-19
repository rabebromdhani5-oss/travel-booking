import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const atelier_id = searchParams.get("atelier_id");
    let query = `
      SELECT s.*, a.titre as atelier_titre, a.prix
      FROM sessions s JOIN ateliers a ON s.atelier_id = a.id
      WHERE s.date_heure >= NOW()
    `;
    const params: any[] = [];
    if (atelier_id) { query += " AND s.atelier_id = ?"; params.push(atelier_id); }
    query += " ORDER BY s.date_heure ASC";
    const [rows] = await pool.query(query, params);
    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Erreur serveur" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { atelier_id, date_heure, places_max } = body;
    const [result]: any = await pool.query(
      "INSERT INTO sessions (atelier_id, date_heure, places_max, places_restantes) VALUES (?,?,?,?)",
      [atelier_id, date_heure, places_max, places_max]
    );
    return NextResponse.json({ success: true, id: result.insertId }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Erreur serveur" }, { status: 500 });
  }
}
