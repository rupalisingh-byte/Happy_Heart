import "./App.css";
import Cart from "./Components/Cart";
import "./Components/food.css";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Home from "./Page/Home";
import Counts from './Components/Counter';
import Header from "./Components/Header";
import Login from "./Page/login"
import Signup from "./Page/signup";

function App() {
  return (
   
  
    
    <BrowserRouter>
    
    
    <Header/>
    
      <Routes>
        
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        {/* <Route path="/NewCart" element ={<NewCart/>}/> */}
        <Route path="/count" element ={<Counts/>}/>
       

        <Route/>
      </Routes>
    </BrowserRouter>
  
  );
}

export default App;
