import api from "../config/api.js";
import { findOrCreateCrypto, saveCryptoData, getHistory } from "../models/crypto_model.js";

export const getCryptoData = async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    const response = await api.get(`/cryptocurrency/listings/latest?limit=${limit}&convert=USD`);
    const data = response.data.data;

    for (let coin of data) {
      const cryptoId = await findOrCreateCrypto(coin.name, coin.symbol); 
      await saveCryptoData(
        cryptoId,
        coin.quote.USD.price,
        coin.quote.USD.volume_24h,
        coin.quote.USD.percent_change_24h
      );
    }

    res.json(data);
  } catch (error) {
    console.error("Error en getCryptoData:", error.response?.data || error.message);
    res.status(500).json({ error: error.message });
  }
};

export const getCryptoHistory = async (req, res) => {
  try {
    const { symbol } = req.params;
    const history = await getHistory(symbol);
    res.json(history);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
