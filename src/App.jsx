  import { BrowserRouter, Routes, Route } from "react-router-dom";

  import Landing from "./pages/Landing";
  import BuyerViewProducts from "./pages/BuyerViewProducts";
  import Login from "./pages/Login";
  import EditProduct from "./pages/EditProduct";
  import FarmerDashboard from "./pages/FarmerDashboard";
  import Cart from "./pages/Cart.jsx";

import BuyerDashboard from "./pages/BuyerDashboard";
  import Register from "./pages/Register";
import FarmerProfile from "./pages/FarmerProfile";
import AddProduct from "./pages/AddProduct";
import FarmerViewProducts from "./pages/FarmerViewProducts";
import FarmerOrders from "./pages/FarmerOrders";
  function App() {
    return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/farmer/dashboard" element={<FarmerDashboard />} />
          <Route path="/buyer/cart" element={<Cart />} />
          
          <Route path="/farmer/edit-product/:id" element={<EditProduct />} />
<Route path="/buyer/view-products" element={<BuyerViewProducts />} /> 
<Route path="/buyer/dashboard" element={<BuyerDashboard />} />
<Route path="/farmer/profile" element={<FarmerProfile />} />

<Route path="/farmer/add-product" element={<AddProduct />} />
<Route path="/farmer/view-products" element={<FarmerViewProducts />} />
<Route path="/farmer/orders" element={<FarmerOrders />} />
        </Routes>
      </BrowserRouter>
    );
  }

  export default App;