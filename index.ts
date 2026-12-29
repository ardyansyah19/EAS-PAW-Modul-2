import express from "express";
import { bukuList, kategoriList } from "./data.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import { requestId } from "./middlewares/requestId.js";
import type { Kategori } from "./types.js";

const app = express();
const PORT = Number(process.env.PORT) || 4000;

app.use(express.json());
app.use(requestId);

// --- Endpoint Kategori (Soal 1) ---
app.get("/kategori", (_req, res) => {
  res.json(kategoriList);
});

app.get("/kategori/:id", (req, res) => {
  const id = Number(req.params.id);
  const kategori = kategoriList.find((k) => k.id === id);

  if (!kategori) {
    res.status(404).json({ pesan: "Kategori tidak ditemukan" });
    return;
  }

  res.json(kategori);
});

app.post("/kategori", (req, res) => {
  const nama = typeof req.body?.nama === "string" ? req.body.nama.trim() : "";

  if (!nama) {
    res.status(400).json({ pesan: "nama wajib diisi" });
    return;
  }

  const nextId =
    kategoriList.length > 0
      ? Math.max(...kategoriList.map((k) => k.id)) + 1
      : 1;

  const kategoriBaru: Kategori = { id: nextId, nama };
  kategoriList.push(kategoriBaru);

  res.status(201).json(kategoriBaru);
});

// --- Endpoint Buku dengan Filter (Soal 2) ---
app.get("/buku", (req, res) => {
  let hasil = [...bukuList];

  if (typeof req.query.penulis === "string" && req.query.penulis.trim() !== "") {
    const cari = req.query.penulis.trim().toLowerCase();
    hasil = hasil.filter((b) => b.penulis.toLowerCase().includes(cari));
  }

  if (req.query.tersedia === "true") {
    hasil = hasil.filter((b) => b.stok > 0);
  }

  res.json(hasil);
});

// --- Rute uji error middleware (Soal 3b) ---
app.get("/error", (_req, _res, next) => {
  next(new Error("Contoh error dari rute /error"));
});

// --- Middleware error paling akhir ---
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server Modul 02 berjalan di http://localhost:${PORT} - index.ts:74`);
});
import express from "express";
import { bukuList, kategoriList } from "./data.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import { requestId } from "./middlewares/requestId.js";
import type { Kategori } from "./types.js";

const app = express();
const PORT = Number(process.env.PORT) || 4000;

app.use(express.json());
app.use(requestId);

// --- Endpoint Kategori (Soal 1) ---
app.get("/kategori", (_req, res) => {
  res.json(kategoriList);
});

app.get("/kategori/:id", (req, res) => {
  const id = Number(req.params.id);
  const kategori = kategoriList.find((k) => k.id === id);

  if (!kategori) {
    res.status(404).json({ pesan: "Kategori tidak ditemukan" });
    return;
  }

  res.json(kategori);
});

app.post("/kategori", (req, res) => {
  const nama = typeof req.body?.nama === "string" ? req.body.nama.trim() : "";

  if (!nama) {
    res.status(400).json({ pesan: "nama wajib diisi" });
    return;
  }

  const nextId =
    kategoriList.length > 0
      ? Math.max(...kategoriList.map((k) => k.id)) + 1
      : 1;

  const kategoriBaru: Kategori = { id: nextId, nama };
  kategoriList.push(kategoriBaru);

  res.status(201).json(kategoriBaru);
});

// --- Endpoint Buku dengan Filter (Soal 2) ---
app.get("/buku", (req, res) => {
  let hasil = [...bukuList];

  if (typeof req.query.penulis === "string" && req.query.penulis.trim() !== "") {
    const cari = req.query.penulis.trim().toLowerCase();
    hasil = hasil.filter((b) => b.penulis.toLowerCase().includes(cari));
  }

  if (req.query.tersedia === "true") {
    hasil = hasil.filter((b) => b.stok > 0);
  }

  res.json(hasil);
});

// --- Rute uji error middleware (Soal 3b) ---
app.get("/error", (_req, _res, next) => {
  next(new Error("Contoh error dari rute /error"));
});

// --- Middleware error paling akhir ---
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server Modul 02 berjalan di http://localhost:${PORT} - index.ts:74`);
});
