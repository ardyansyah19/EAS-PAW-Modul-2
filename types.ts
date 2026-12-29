export type Kategori = {
  id: number;
  nama: string;
};

export interface Buku {
  id: number;
  judul: string;
  penulis: string;
  isbn: string;
  kategori: string;
  stok: number;
}

export class HttpError extends Error {
  status: number;

  constructor(pesan: string, status = 500) {
    super(pesan);
    this.status = status;
  }
}
export type Kategori = {
  id: number;
  nama: string;
};

export interface Buku {
  id: number;
  judul: string;
  penulis: string;
  isbn: string;
  kategori: string;
  stok: number;
}

export class HttpError extends Error {
  status: number;

  constructor(pesan: string, status = 500) {
    super(pesan);
    this.status = status;
  }
}
