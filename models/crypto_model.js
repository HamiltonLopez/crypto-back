import db from "../config/db.js";

export const findOrCreateCrypto = async (name, symbol) => {
  const [result] = await db.query(
    "INSERT IGNORE INTO cryptocurrency (name, symbol) VALUES (?, ?)",
    [name, symbol]
  );
  if (result.insertId) {
    return result.insertId; 
  } else {
    const [rows] = await db.query(
      "SELECT id FROM cryptocurrency WHERE symbol = ?",
      [symbol]
    );
    return rows[0].id;
  }
};

export const saveCryptoData = async (
  cryptoId,
  price,
  volume,
  percent_change
) => {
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
