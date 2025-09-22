import EmployeeForm from "./EmployeeForm";
import EmployeeTable from "./EmployeeTable";
import { fetchEmployees, fetchDepartments, updateEmployee,deleteEmployee,createEmployee } from "../api";
import { useState,useEffect } from "react";

export default function EmployeePage() {
    const [employees, setEmployees] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [editingEmployee, setEditingEmployee] = useState(null);

    const loadEmployees = async() =>{
        const data = await fetchEmployees();
        setEmployees(Array.isArray(data)? data: []);
    };

    const loadDepartments = async() => {
        const data = await fetchDepartments();
        setDepartments(Array.isArray(data)? data:[]);
    };

    useEffect(() => {
    loadEmployees();
    loadDepartments();
  }, []);
    
    const handleDelete = async (id)=> {
        if(!confirm("Do you want to delete the employee?")) return;
        await deleteEmployee(id);
        loadEmployees;
    };

    const handleSubmit = async(payload, id)=>{
        if(id){
            await updateEmployee(id, payload);
            setEditingEmployee(null);
        }
        else{
            await createEmployee(payload);
        }
        loadEmployees();
    };

    return(
        <div className="container mt-4">
            <h2>Employees</h2>
            <div className="row">
                <div className="col-md-5 mb-4">
                    <EmployeeForm
                    onSubmit={handleSubmit}
                    departments={departments}
                    editingEmployee={editingEmployee}
                    onCancel={() => setEditingEmployee(null)} />
                </div>
                <div className="col-md-7">
                    <EmployeeTable
                    employees={data}
                    onEdit={(emp) =>setEditingEmployee(emp)}
                    onDelete={handleDelete}/>
                </div>
            </div>
        </div>
    );
}