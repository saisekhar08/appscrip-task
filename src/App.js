import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProductGrid from "./components/ProductGrid";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Header />
      <ProductGrid />
      <Footer />
    </div>
  );
}

export default App;

