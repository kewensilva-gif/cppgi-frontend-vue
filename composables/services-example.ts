import axios from "axios";

// const baseUrl = "https://bis365.com.br/saude365/api/v2/"; //TESTE
const baseUrl = "http://localhost/api";
const headers = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": "*",
  Accept: "*/*",
};

const axiosInstance = axios.create({
  method: "GET",
  baseURL: baseUrl,
  headers: headers,
});

// Verifique se o código está sendo executado no navegador antes de acessar o localStorage
if (import.meta.client) {
  axiosInstance.interceptors.request.use(async (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  });
}

export const api = {
  get(endpoint: any) {
    return axiosInstance.get(endpoint);
  },
  post(endpoint: any, body: any) {
    return axiosInstance.post(endpoint, body);
  },
  put(endpoint: any, body: any) {
    return axiosInstance.put(endpoint, body);
  },
  delete(endpoint: any) {
    return axiosInstance.delete(endpoint);
  },
};

export default axiosInstance;
