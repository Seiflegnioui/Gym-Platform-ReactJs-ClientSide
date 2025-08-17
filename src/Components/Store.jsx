import React from "react";
import { useAppContext } from "../api/AppContext";
import Index from "./user/Supplements/Index.jsx";
import IndexMaterial from "./user/Material/Index.jsx";
import AllPosts from "./posts/AllPosts.jsx";

export default function Store() {
  const { StoreComponent } = useAppContext();
  const showComponent =()=>{
    switch(StoreComponent.component){
      case("supplements"):
        return <Index/>
      case("material"):
        return <IndexMaterial/>
      case('coachs'):
        return <AllPosts/>
      default :
        return <Index/>

    }
  }
  return (
    <div>
        {showComponent()}
    </div>
  );
}
