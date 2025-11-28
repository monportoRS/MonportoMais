import axios from "axios";

export const api = axios.create({
  baseURL: "https://apismon.hospitalmonporto.com.br",
  headers: {
    "Content-Type": "application/json",
    Authorization: "Mon#25Portoti", // header fixo exigido pela API
  },
});
