import db from "../config/db.js";

export const findOrCreateCrypto = async (name, symbol) => {
  const [rows] = await db.query("SELECT id FROM cryptocurrency WHERE symbol = ?", [symbol]);
  
  if (rows.length > 0) {
    return rows[0].id;
  }

  const [result] = await db.query("INSERT INTO cryptocurrency (name, symbol) VALUES (?, ?)", [name, symbol]);
  return result.insertId;
};

export const saveCryptoData = async (cryptoId, price, volume, percent_change) => {
  const query = `
    INSERT INTO history (crypto_id, price, volume, percent_change, created_at)
    VALUES (?, ?, ?, ?, NOW())
  `;
  await db.query(query, [cryptoId, price, volume, percent_change]);
};

export const getHistory = async (symbol) => {
  const query = `
    SELECT h.id, c.name, c.symbol, h.price, h.volume, h.percent_change, h.created_at
    FROM history h
    JOIN cryptocurrency c ON h.crypto_id = c.id
    WHERE c.symbol = ?
    ORDER BY h.created_at DESC
    LIMIT 50
  `;
  const [rows] = await db.query(query, [symbol]);
  return rows;
};