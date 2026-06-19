import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const membre_id = searchParams.get("membre_id");
  try {
    const [rows] = await pool.query(
      `SELECT r.*, s.date_heure, a.titre as atelier_titre
       FROM reservations r
       JOIN sessions s ON r.session_id = s.id
       JOIN ateliers a ON s.atelier_id = a.id
       WHERE r.membre_id = ?
       ORDER BY s.date_heure DESC`,
      [membre_id]
    );
    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Erreur serveur" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { membre_id, session_id } = await req.json();
    const conn = await pool.getConnection();
    try {
      await conn.beginTransaction();
      const [sessions]: any = await conn.query(
        "SELECT places_restantes FROM sessions WHERE id = ? FOR UPDATE",
        [session_id]
      );
      if (!sessions[0] || sessions[0].places_restantes <= 0) {
        await conn.rollback();
        return NextResponse.json({ success: false, message: "Session complète" }, { status: 409 });
      }
      const [exists]: any = await conn.query(
        "SELECT id FROM reservations WHERE membre_id=? AND session_id=?",
        [membre_id, session_id]
      );
      if (exists.length > 0) {
        await conn.rollback();
        return NextResponse.json({ success: false, message: "Déjà réservé" }, { status: 409 });
      }
      const [result]: any = await conn.query(
        "INSERT INTO reservations (membre_id, session_id, statut) VALUES (?,?,'confirmée')",
        [membre_id, session_id]
      );
      await conn.query(
        "UPDATE sessions SET places_restantes = places_restantes - 1 WHERE id = ?",
        [session_id]
      );
      await conn.commit();
      return NextResponse.json({ success: true, id: result.insertId }, { status: 201 });
    } catch (err) {
      await conn.rollback();
      throw err;
    } finally {
      conn.release();
    }
  } catch (error) {
    return NextResponse.json({ success: false, message: "Erreur serveur" }, { status: 500 });
  }
}
