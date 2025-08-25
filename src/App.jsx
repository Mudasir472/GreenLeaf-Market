import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

function App() {

  return (
    <>
      <Router>
        {/* <ScrollToTop /> */}
        <Toaster reverseOrder={false} />
        <Navbar />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            
          </Routes>
        </div>
        <Footer />
      </Router>
    </>
  )
}

export default App