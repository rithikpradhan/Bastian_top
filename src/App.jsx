import React, { useState } from "react";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Gallery from "./components/Gallery.jsx";
import Menu from "./components/Menu.jsx";
import BookTable from "./components/BookTable.jsx";
import RealExperience from "./components/RealExperience.jsx";
import ScrollChoreography from "./components/ScrollChoreography.jsx";
import Ourstory from "./pages/Ourstory.jsx";
import BuzzPage from "./pages/Buzz.jsx";
import ScrollToTop from "./pages/ScrollToTop.jsx";
import { Routes, Route } from "react-router-dom";
import Footer from "./components/Footer.jsx";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./App.css";

gsap.registerPlugin(ScrollTrigger);
function App() {
  const [branch, setBranch] = useState("main");

  return (
    <div className="App">
      <ScrollToTop />
      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <ScrollChoreography branch={branch} />
              <Hero branch={branch} setBranch={setBranch} />

              <main>
                <About branch={branch} />

                <Gallery branch={branch} />

                <Menu branch={branch} />

                <BookTable />

                <RealExperience />
              </main>

              <Footer />
            </>
          }
        />

        {/* Seprate Pages */}
        <Route path="/ourstory" element={<Ourstory />} />
        <Route path="/thebuzz" element={<BuzzPage />} />
      </Routes>
    </div>
  );
}

export default App;
