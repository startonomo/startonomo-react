import axios from "axios";

const api = axios.create({
  baseURL: "http://laravel_app:80/api" // container backend + porta interna
});

export default api;
