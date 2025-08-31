import React, { useState } from "react";
import LoadParent from "./components/Loading/LoadParent";
import Home from "./components/LandingPage/Home";
import MenuPage from "./components/Menu/MenuPage";

const App = () => {
  const [menuOpen, setmenuOpen] = useState(false)
  return (
    <div className="h-screen bg-[#111] overflow-hidden">
      <MenuPage menuOpen={menuOpen} setmenuOpen={setmenuOpen} />
      <LoadParent />
      <Home menuOpen={menuOpen} setmenuOpen={setmenuOpen} />
    </div>
  );
};
export default App;
