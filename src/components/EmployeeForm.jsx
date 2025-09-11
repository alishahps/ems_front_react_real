import { useState } from "react";

export default function EmployeeForm({ onSubmit, departments}) {
    const [EmployeeName, setEmployeeName] = useState("");
    const [Designation, setDesignation] = useState("");
    const [DateOfJoining, setDateOfJoining] = useState("");
    const [Contact, SetContact] = useState("");
    const [IsActive, setIsActive] = useState(true);
    const [DepartmentId, setDepartmentId] = useState("");


const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
        EmployeeName,
        Designation,
        DateOfJoining,
        Contact,
        IsActive,
        DepartmentId: Number(DepartmentId),
    };
    onSubmit(payload);
    setEmployeeName("");
    setDesignation("");
    setDateOfJoining("");
    setContact("");
    setIsActive(true);
    setDepartmentId("");
};

return(
    <>
        <div className="card shadow-sm">
            <div className="card-body">
                <h4 className="card-title">Add Employee</h4>
                <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <label className="form-label">Employee Name</label>
                        <input className="form-control" type="text" value={EmployeeName} onChange={(e) =>setEmployeeName(e.target.value)} required/>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Designation</label>
                        <input className="form-control" type="text" value={Designation} onChange={(e) => setDesignation(e.target.value)} required />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Date Of Joining</label>
                        <input type="text" className="form-control" value={DateOfJoining} onChange={(e) => setDateOfJoining(e.target.value)} required/>
                    </div>

                    <div className="mb-3">
                        
                    </div>
                </form>
            </div>
        </div>
    </>
);
}