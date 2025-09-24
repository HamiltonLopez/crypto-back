import axios from "axios";
import dotenv from "dotenv"

dotenv.config();

const api = axios.create({
  baseURL: "https://sandbox-api.coinmarketcap.com/v1",
  headers: {
    "X-CMC_PRO_API_KEY": process.env.CMC_API_KEY
  }
});

export default api;
