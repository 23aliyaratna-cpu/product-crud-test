/**
 * ProductRepository.js
 * Implementasi operasi CRUD untuk entitas Product
 * Menggunakan in-memory storage (array) sebagai database sederhana
 */

class Product {
  constructor({ id, name, price, stock, category }) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.stock = stock;
    this.category = category;
    this.createdAt = new Date().toISOString();
    this.updatedAt = new Date().toISOString();
  }
}

class ProductRepository {
  constructor() {
    this.products = [];
    this.nextId = 1;
  }

  // ─── CREATE ───────────────────────────────────────────────
  create({ name, price, stock, category }) {
    if (!name || name.trim() === "") {
      throw new Error("Nama produk tidak boleh kosong");
    }
    if (price === undefined || price === null) {
      throw new Error("Harga produk wajib diisi");
    }
    if (typeof price !== "number" || price < 0) {
      throw new Error("Harga produk harus berupa angka positif");
    }
    if (stock < 0) {
      throw new Error("Stok produk tidak boleh negatif");
    }

    const product = new Product({
      id: this.nextId++,
      name: name.trim(),
      price,
      stock: stock ?? 0,
      category: category ?? "Umum",
    });

    this.products.push(product);
    return product;
  }

  // ─── READ ALL ─────────────────────────────────────────────
  findAll() {
    return [...this.products];
  }

  // ─── READ BY ID ───────────────────────────────────────────
  findById(id) {
    const product = this.products.find((p) => p.id === id);
    if (!product) {
      throw new Error(`Produk dengan ID ${id} tidak ditemukan`);
    }
    return { ...product };
  }

  // ─── UPDATE ───────────────────────────────────────────────
  update(id, data) {
    const index = this.products.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new Error(`Produk dengan ID ${id} tidak ditemukan`);
    }

    if (data.name !== undefined && data.name.trim() === "") {
      throw new Error("Nama produk tidak boleh kosong");
    }
    if (data.price !== undefined && (typeof data.price !== "number" || data.price < 0)) {
      throw new Error("Harga produk harus berupa angka positif");
    }
    if (data.stock !== undefined && data.stock < 0) {
      throw new Error("Stok produk tidak boleh negatif");
    }

    this.products[index] = {
      ...this.products[index],
      ...data,
      id, // id tidak boleh diubah
      updatedAt: new Date().toISOString(),
    };

    return { ...this.products[index] };
  }

  // ─── DELETE ───────────────────────────────────────────────
  delete(id) {
    const index = this.products.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new Error(`Produk dengan ID ${id} tidak ditemukan`);
    }

    const deleted = this.products.splice(index, 1)[0];
    return { ...deleted };
  }

  // ─── HELPER ───────────────────────────────────────────────
  count() {
    return this.products.length;
  }

  clear() {
    this.products = [];
    this.nextId = 1;
  }
}

module.exports = { Product, ProductRepository };
