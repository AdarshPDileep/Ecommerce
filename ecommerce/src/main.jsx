import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import App from './App.jsx';
import Navbar from './Components/Navbar/Navbar.jsx';
import Footer from './Components/Footer/Footer.jsx';
import Login from './Pages/Login/Login.jsx';
import LandingPage from './Pages/LandinPage/LandingPage.jsx';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Signup from './Pages/Signup/Signup.jsx';
import Homepage from './Pages/Homepage/Homepage.jsx';
import Detailpage from './Pages/Detailpage/Detailpage.jsx';
import Forgotpage from './Pages/Forgotpassword/Forgotpage.jsx';


import AddProduct from './Pages/Addproduct/Addproduct.jsx';


import UpdatePage from './Pages/UpdatePage/UpdatePage.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={
          <>
            <Navbar />
            <LandingPage />
            <Footer />
          </>
        }/>

        <Route path='/login' element={
          <>
            <Navbar />
            <Login />
            <Footer />
          </>
        }/>

        <Route path='/signin' element={
          <>
            <Navbar />
            <Signup />
            <Footer />
          </>
        }/>

        <Route path='/homepage' element={
          <>
            <Navbar />
            <Homepage />
            <Footer />
          </>
        }/>

        <Route path='/detailpage/:id' element={
          <>
            <Navbar />
            <Detailpage />
            <Footer />
          </>
        }/>

        <Route path='/forgotpage' element={
          <>
            <Navbar />
            <Forgotpage />
            <Footer />
          </>
        }/>

       
        <Route path='/add-product' element={
          <>
            <Navbar />
            <AddProduct />
            <Footer />
          </>
        }/>

        
        <Route path='/update/:id' element={
          <>
            <Navbar />
            <UpdatePage />
            <Footer />
          </>
        }/>

      </Routes>
    </BrowserRouter>
  </StrictMode>
);
