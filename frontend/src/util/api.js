import axios from "../util/axios.customize";

const loginAPI = (email, password) => {
  return axios.post("/v1/api/login", { email, password });
};

const registerAPI = (name, email, password) => {
  return axios.post("/v1/api/register", { name, email, password });
};

const getUsersAPI = () => {
  return axios.get("/v1/api/user");
};

const getAccountAPI = () => {
  return axios.get("/v1/api/account");
};

export { loginAPI, registerAPI, getUsersAPI, getAccountAPI };
