// App.jsx is the main Component, and Navbar, EmployeeTable etc are subcomponents
import './App.css'
import Navbar from "./components/Navbar";
// return in a single block using <></>
//import the required hooks
import { useEffect,useState } from 'react';
//import the required api functions
import { fetchEmployees } from './api';
//import the component to list employees
import EmployeeTable from './components/EmployeeTable';
import FrontPage from './components/FrontPage';
import EmployeeForm from './components/EmployeeForm';
import EmployeePage from './components/EmployeePage';
import DepartmentsPage from './components/DepartmentsPage';
import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
function App() {
  //create useState hooks for setting employee list and loading event and error event
  const[data, setEmployees]=useState([]);
  const[loading, setLoading]=useState(false);
  const[error, setError]=useState(null);
  //create an async loader to call fetchEmployees api helper and handle its state
  //using the useEffect hook, call an async function to load employees
  useEffect(()=>{
    loadEmployees();
  },[]);

  //define the loadEmployees() async function 
  const loadEmployees=async()=>{
    try{
      setLoading(true); //initial loading state to true
      setError(null); //initial error state to null
      //call the fetchEmployees() function asynchronously
      const data=await fetchEmployees();
      //save the data to employees list using setEmployees
      setEmployees(Array.isArray(data)? data:[]) //if it is a valid array then save it or else save a blank lisst[]
    } catch(err){
      //if any error, set the error value using setError()
      setError("Failed to load employees")
    } finally{
      setLoading(false);
    }
  }
  return (
    <>
    <Router>
      <Navbar/>
      {/* <FrontPage/> */}
      <div className="container mt-4">
      
        <Routes>
          <Route path="/" element={<EmployeePage/>} />
          <Route path="/" element={<EmployeeTable/>} />
          <Route path="/departments" element={<DepartmentsPage/>} />
        </Routes>
        
        
        
       
       
        </div>
      </Router>
      
    </>
  )
}
//we can give this here, or give it with the function too, i.e export default function App(){return .... etc}
export default App

