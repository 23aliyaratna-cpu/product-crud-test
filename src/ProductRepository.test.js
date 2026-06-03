/**
 * ProductRepository.test.js
 * Unit Test untuk operasi CRUD entitas Product
 *
 * Metodologi  : AAA (Arrange, Act, Assert)
 * Framework   : Jest
 * Total Test  : 15 test cases (positif & negatif)
 */

const { ProductRepository } = require("../src/ProductRepository");

// ════════════════════════════════════════════════════════════
//  SETUP
// ════════════════════════════════════════════════════════════
let repo;

beforeEach(() => {
  // Buat instance baru sebelum setiap test agar data selalu bersih
  repo = new ProductRepository();
});

// ════════════════════════════════════════════════════════════
//  CREATE
// ════════════════════════════════════════════════════════════
describe("CREATE - Membuat produk baru", () => {
  // ── TC-01 ─────────────────────────────────────────────────
  test("TC-01 [POSITIF] Berhasil membuat produk dengan data lengkap", () => {
    // Arrange
    const data = { name: "Laptop ASUS", price: 8500000, stock: 10, category: "Elektronik" };

    // Act
    const result = repo.create(data);

    // Assert
    expect(result).toBeDefined();
    expect(result.id).toBe(1);
    expect(result.name).toBe("Laptop ASUS");
    expect(result.price).toBe(8500000);
    expect(result.stock).toBe(10);
    expect(result.category).toBe("Elektronik");
  });

  // ── TC-02 ─────────────────────────────────────────────────
  test("TC-02 [POSITIF] Membuat produk tanpa stock & category menggunakan nilai default", () => {
    // Arrange
    const data = { name: "Mouse Wireless", price: 150000 };

    // Act
    const result = repo.create(data);

    // Assert
    expect(result.stock).toBe(0);
    expect(result.category).toBe("Umum");
  });

  // ── TC-03 ─────────────────────────────────────────────────
  test("TC-03 [POSITIF] Setiap produk baru mendapatkan ID yang unik & bertambah", () => {
    // Arrange
    const produk1 = { name: "Produk A", price: 1000 };
    const produk2 = { name: "Produk B", price: 2000 };

    // Act
    const result1 = repo.create(produk1);
    const result2 = repo.create(produk2);

    // Assert
    expect(result1.id).toBe(1);
    expect(result2.id).toBe(2);
    expect(result1.id).not.toBe(result2.id);
  });

  // ── TC-04 ─────────────────────────────────────────────────
  test("TC-04 [NEGATIF] Gagal membuat produk jika nama kosong", () => {
    // Arrange
    const data = { name: "", price: 50000 };

    // Act & Assert
    expect(() => repo.create(data)).toThrow("Nama produk tidak boleh kosong");
  });

  // ── TC-05 ─────────────────────────────────────────────────
  test("TC-05 [NEGATIF] Gagal membuat produk jika harga bernilai negatif", () => {
    // Arrange
    const data = { name: "Produk Aneh", price: -500 };

    // Act & Assert
    expect(() => repo.create(data)).toThrow("Harga produk harus berupa angka positif");
  });

  // ── TC-06 ─────────────────────────────────────────────────
  test("TC-06 [NEGATIF] Gagal membuat produk jika stok bernilai negatif", () => {
    // Arrange
    const data = { name: "Produk X", price: 10000, stock: -3 };

    // Act & Assert
    expect(() => repo.create(data)).toThrow("Stok produk tidak boleh negatif");
  });
});

// ════════════════════════════════════════════════════════════
//  READ
// ════════════════════════════════════════════════════════════
describe("READ - Membaca data produk", () => {
  // ── TC-07 ─────────────────────────────────────────────────
  test("TC-07 [POSITIF] Berhasil mendapatkan semua produk (findAll)", () => {
    // Arrange
    repo.create({ name: "Keyboard", price: 250000 });
    repo.create({ name: "Monitor", price: 1500000 });

    // Act
    const results = repo.findAll();

    // Assert
    expect(results).toHaveLength(2);
    expect(results[0].name).toBe("Keyboard");
    expect(results[1].name).toBe("Monitor");
  });

  // ── TC-08 ─────────────────────────────────────────────────
  test("TC-08 [POSITIF] Berhasil mendapatkan produk berdasarkan ID (findById)", () => {
    // Arrange
    repo.create({ name: "Headset", price: 300000 });

    // Act
    const result = repo.findById(1);

    // Assert
    expect(result).toBeDefined();
    expect(result.id).toBe(1);
    expect(result.name).toBe("Headset");
  });

  // ── TC-09 ─────────────────────────────────────────────────
  test("TC-09 [NEGATIF] Gagal findById jika ID tidak ditemukan", () => {
    // Arrange – repo kosong, tidak ada produk

    // Act & Assert
    expect(() => repo.findById(99)).toThrow("Produk dengan ID 99 tidak ditemukan");
  });

  // ── TC-10 ─────────────────────────────────────────────────
  test("TC-10 [POSITIF] findAll mengembalikan array kosong jika belum ada produk", () => {
    // Arrange – repo masih kosong

    // Act
    const results = repo.findAll();

    // Assert
    expect(results).toBeInstanceOf(Array);
    expect(results).toHaveLength(0);
  });
});

// ════════════════════════════════════════════════════════════
//  UPDATE
// ════════════════════════════════════════════════════════════
describe("UPDATE - Memperbarui data produk", () => {
  // ── TC-11 ─────────────────────────────────────────────────
  test("TC-11 [POSITIF] Berhasil mengupdate nama dan harga produk", () => {
    // Arrange
    repo.create({ name: "Speaker Mini", price: 200000, stock: 5 });

    // Act
    const result = repo.update(1, { name: "Speaker Bluetooth", price: 350000 });

    // Assert
    expect(result.name).toBe("Speaker Bluetooth");
    expect(result.price).toBe(350000);
    expect(result.stock).toBe(5); // field lain tidak berubah
  });

  // ── TC-12 ─────────────────────────────────────────────────
  test("TC-12 [POSITIF] Update tidak mengubah ID produk", () => {
    // Arrange
    repo.create({ name: "Webcam", price: 500000 });

    // Act
    const result = repo.update(1, { id: 999, name: "Webcam HD" });

    // Assert
    expect(result.id).toBe(1); // ID tetap 1
    expect(result.name).toBe("Webcam HD");
  });

  // ── TC-13 ─────────────────────────────────────────────────
  test("TC-13 [NEGATIF] Gagal update jika ID produk tidak ditemukan", () => {
    // Arrange – repo kosong

    // Act & Assert
    expect(() => repo.update(999, { name: "Produk Baru" })).toThrow(
      "Produk dengan ID 999 tidak ditemukan"
    );
  });
});

// ════════════════════════════════════════════════════════════
//  DELETE
// ════════════════════════════════════════════════════════════
describe("DELETE - Menghapus data produk", () => {
  // ── TC-14 ─────────────────────────────────────────────────
  test("TC-14 [POSITIF] Berhasil menghapus produk berdasarkan ID", () => {
    // Arrange
    repo.create({ name: "Flash Disk 32GB", price: 80000 });
    expect(repo.count()).toBe(1);

    // Act
    const deleted = repo.delete(1);

    // Assert
    expect(deleted.name).toBe("Flash Disk 32GB");
    expect(repo.count()).toBe(0); // produk sudah terhapus
  });

  // ── TC-15 ─────────────────────────────────────────────────
  test("TC-15 [NEGATIF] Gagal menghapus produk jika ID tidak ditemukan", () => {
    // Arrange – repo kosong

    // Act & Assert
    expect(() => repo.delete(404)).toThrow("Produk dengan ID 404 tidak ditemukan");
  });
});
