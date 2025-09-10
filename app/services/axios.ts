import axiosInstance from "axios";
import ENDPOINT from "./endpoint";
import * as local from "@/app/utils/localStorage";

const axios = axiosInstance.create({
  baseURL: ENDPOINT.BASE_URL,
  timeout: 60000,
  headers: { "Access-Control-Allow-Headers": "Content-Type" },
});

axios.interceptors.request.use(
  async (config) => {
    const accessToken = local.get("accessToken")
      ? "Bearer " + local.get("accessToken")
      : null;
    if (accessToken) {
      config.headers = Object.assign({}, config.headers, {
        Authorization: accessToken,
      });
    }
    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);

axios.interceptors.response.use(
  async (res) => {
    console.log(res);
    return res;
  },
  (err) => {
    console.log("err", err);
    return err;
  }
);

export default axios;
