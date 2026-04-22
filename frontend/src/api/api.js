import axios from "axios";

const API = axios.create({
  baseURL: "https://p-expense.onrender.com/api"
});

export default API;