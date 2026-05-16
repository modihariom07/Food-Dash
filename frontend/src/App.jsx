import { useState } from "react";
import Footer from "./Components/Footer";
import LoginPopup from "./Components/LoginPopup";
import Navbar from "./Components/Navbar";
import AppRoutes from "./routes/AppRoutes";


function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [isSignupMode, setIsSignupMode] = useState(false);

  const handleShowLogin = (isSignup = false) => {
    setIsSignupMode(isSignup);
    setShowLogin(true);
  };

  const handleCloseLogin = () => {  
    setShowLogin(false);
    setIsSignupMode(false);
  };

  return (
    <>
      {showLogin && (
        <LoginPopup onClose={handleCloseLogin} isSignupMode={isSignupMode} />
      )}
      <Navbar
        onSignIn={() => handleShowLogin(false)}
        onSignUp={() => handleShowLogin(true)}
      />

      <AppRoutes/>
      <Footer />
    </>
  );
}

export default App;
