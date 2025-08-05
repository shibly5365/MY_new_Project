import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  BrowserRouter,
} from "react-router-dom";
import Home from "./Project/UserSide/Home/Home";
import ProductsPage from "./Project/UserSide/Pages/ProductsPage";
import LoginPage from "./Project/UserSide/Home/LoginForm/LoginPage";
import SignupPage from "./Project/UserSide/Home/LoginForm/SignupPage";
import ShowProduct from "./Project/UserSide/Pages/ShowProduct";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/productpage" element={<ProductsPage/>} />
        <Route path="/loginpage" element={<LoginPage/>}/>
        <Route path="/signup" element={<SignupPage/>}/>
        <Route path="/showproducts" element={<ShowProduct/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
