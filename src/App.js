
import './App.css';
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import HomePage from './Pages/HomePage';
import ShopePage from './Pages/ShopePage';
import RegisterPage from './Pages/RegisterPage';
import ReviewPage from './Pages/ReviewPage';
import Contactus from './Pages/Contactus';

function App() {
  return (
    <div >
      <BrowserRouter>

       <Routes>
                       <Route path="/" element={<HomePage/> } />
                       <Route path="shop" element={<ShopePage /> } />
                        <Route path="register" element={<RegisterPage /> } />
                       <Route path="review" element={<ReviewPage /> } />
                      <Route path="contact" element={<Contactus/> } />



                </Routes>

      </BrowserRouter>



    </div>
  );
}

export default App;
