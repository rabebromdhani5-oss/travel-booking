import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const technique = searchParams.get("technique");
    let query = "SELECT * FROM oeuvres ORDER BY created_at DESC";
    const params: any[] = [];
    if (technique && technique !== "Tous") {
      query = "SELECT * FROM oeuvres WHERE technique = ? ORDER BY created_at DESC";
      params.push(technique);
    }
    const [rows] = await pool.query(query, params);
    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Erreur serveur" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { titre, artiste, technique, dimensions, description, statut } = await req.json();
    const [result]: any = await pool.query(
      "INSERT INTO oeuvres (titre, artiste, technique, dimensions, description, statut) VALUES (?,?,?,?,?,?)",
      [titre, artiste, technique, dimensions, description, statut || "disponible"]
    );
    return NextResponse.json({ success: true, id: result.insertId }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Erreur serveur" }, { status: 500 });
  }
}
