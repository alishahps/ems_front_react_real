import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
//import bootstrap css and js files
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
//if we are typing this here instead of in App.jsx, because in the case where we create another jsx file, 
//we have to type that there again, so by typing it in main, we don't need to type it again and again


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
