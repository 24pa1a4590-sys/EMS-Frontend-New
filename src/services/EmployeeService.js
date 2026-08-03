import axios from "axios";

const BASE_URL = "https://ems-backend-33in.onrender.com/api/employees";

export const getAllEmployees = () => {
    return axios.get(BASE_URL);
};
export const addEmployee = (employee) => {
    return axios.post(BASE_URL, employee);
};
export const getEmployeeById = (id) => {
    return axios.get(`${BASE_URL}/${id}`);
};

export const updateEmployee = (id, employee) => {
    return axios.put(`${BASE_URL}/${id}`, employee);
};
export const deleteEmployee = (id) => {
    return axios.delete(`${BASE_URL}/${id}`);
};