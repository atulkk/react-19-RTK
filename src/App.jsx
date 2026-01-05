import { Routes, Route } from "react-router-dom";
import CartList from "./cartlist";
import Header from "./components/Header.jsx";
import Home from "./Home.jsx";
import  Productpage from "./Productpage.jsx";

function App() {
  return (
    <>
      <Header />

      <main className="container">
        <Routes>
           <Route path="/" element={<Home />} />
          <Route path="/product" element={<Productpage />} />
          <Route path="/cart" element={<CartList />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
