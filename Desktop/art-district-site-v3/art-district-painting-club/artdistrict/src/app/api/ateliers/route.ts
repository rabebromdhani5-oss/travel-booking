import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function GET() {
  try {
    const [rows] = await pool.query("SELECT * FROM ateliers ORDER BY id ASC");
    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Erreur serveur" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { titre, categorie, niveau, duree, prix, places_max, description, formateur_id } = body;
    const [result]: any = await pool.query(
      "INSERT INTO ateliers (titre, categorie, niveau, duree, prix, places_max, description, formateur_id) VALUES (?,?,?,?,?,?,?,?)",
      [titre, categorie, niveau, duree, prix, places_max, description, formateur_id]
    );
    return NextResponse.json({ success: true, id: result.insertId }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Erreur serveur" }, { status: 500 });
  }
}
