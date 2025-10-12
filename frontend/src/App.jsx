
import Navbar from "./Components/Navbar/Navbar";
import LoginPopup from "./component/LoginPopup/LoginPopup";
import { useState } from "react";


import Front1 from "./component/front1/Front1";
import Footer from "./component/Footer/Footer";

const App = () => {
  const [showLogin, setShowLogin] = useState(false);


  return (
   <>
         {showLogin ? <LoginPopup setShowLogin={setShowLogin} /> : <></>}

    <div className="container">

     
      <Navbar setShowLogin={setShowLogin} />

      <Front1/>
      <Footer/>
     
    </div>
   </>
  
 
  )
}
export default App   