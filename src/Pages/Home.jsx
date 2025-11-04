import React from "react";
import Header from "../Components/Header";
import MenuList from "../Components/MenuList";
import Menu from "./Menu";
function Home() {
  const [catagory, setCatagory] = React.useState("All");
  return (
    <div>
      <Header />
      <MenuList catagory={catagory} setCatagory={setCatagory}/>
      <Menu/>
    </div>
  );
}

export default Home;
