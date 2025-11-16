import express from "express";
import { db } from "../db.js";

const router = express.Router();

// GET all properties
router.get("/", async (req, res) => {
  const result = await db.query("SELECT * FROM properties ORDER BY id ASC");
  res.json(result.rows);
});

// GET one property
router.get("/:id", async (req, res) => {
  const result = await db.query("SELECT * FROM properties WHERE id = $1", [
    req.params.id,
  ]);
  res.json(result.rows[0]);
});

// POST create a property
router.post("/", async (req, res) => {
  const { title, description, price, address, city, property_type } = req.body;

  const result = await db.query(
    `INSERT INTO properties (title, description, price, address, city, property_type)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [title, description, price, address, city, property_type]
  );

  res.json(result.rows[0]);
});

export default router;
