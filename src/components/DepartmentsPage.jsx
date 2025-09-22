import { useEffect, useState } from "react";
import { fetchDepartments } from "../api";

export default function DepartmentsPage(){
    const [departments, setDepartments] = useState([]);

    const loadDepartments = async () => {
        try{
            const data = await fetchDepartments();
            setDepartments(Array.isArray(data)? data :[]);
        }
        catch (error){
            console.error("Error while fetching departments",error);
        }
    };

    useEffect(()=>{
        loadDepartments();
    },[]);

    return(
        <>
            <div className="card-body">
                <h5 className="card-title mb-3">Departments List</h5>
                <div className="table-responsive">
                    <table className="table table-striped align-middle">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Department Name</th>
                            </tr>
                        </thead>
                        <tbody>
                            {departments && departments.length >0 ? (
                                departments.map((dept, index) => (
                                    <tr key={dept.DepartmentId ?? index}>
                                        <td>{dept.DepartmentId?? index+1}</td>
                                        <td>{dept.DepartmentName}</td>
                                    </tr>
                                ))
                            ): (
                                <tr>
                                    <td colSpan="3" className="text-center py-4">
                                        No departments found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>    
            </div>   
        </>
    )
}
