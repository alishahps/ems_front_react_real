// here we have pure API, so we use js file here instead of jsx
//create a centralized axios client and helper functions for backend
//this file will be responsible for getting data from API
import axios from "axios";

//declare the base url
const BASE_URL ="http://127.0.0.1:8000/"

//create an axios instance for accessing apis with standard values
//api is the axios instance
export const api =axios.create({
    baseURL:BASE_URL,
    headers:{"Content-Type":"application/json"},
    timeout:15000,
    // 15000ms
    //content type is json, means the response and input is json
});

//CRUD Helpers for employees
//by using this export const fetchEmployee,when api.js is used, we can get all the content by simply calling fetchEmployees
export const fetchEmployees=async()=>{
    const res=await api.get("/employees");
    return res.data;
};

export const fetchEmployeeById=async(id)=>{
    const res=await api.get(`/employees/${id}`);
    //we are using ` not ' since we are using $ for id, it won't work with ""
    return res.data;
};
//a set of data is taken for creating, so here we give the name for this set of data as payload
export const createEmployee=async(payload)=>{
    const res=await api.post("/employees",payload);
    return res.data;
};

export const updateEmployee=async(id,payload)=>{
    const res=await api.put(`/employees/${id}`,payload);
    //since for updation we need to give the id which we want to update
    return res.data;
};

export const deleteEmployee=async(id)=>{
    const res=await api.delete(`/employees/${id}`);
    //we are using ` not ' since we are using $ for id, it won't work with ""
    return res.data;
};

export const fetchDepartments = async ()=>{
    const res = await api.get("/departments");
    return res.data;
}