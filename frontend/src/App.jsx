import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Services from "./pages/Services";
import About from "./pages/About";

function App() {
  return (
    <BrowserRouter>

      <div className="min-h-screen flex flex-col bg-white">

        <Header />

        <main className="flex-1">

          <Routes>

            <Route path="/" element={<Home />} />

            <Route
              path="/services"
              element={<Services />}
            />

            <Route
              path="/about"
              element={<About />}
            />

          </Routes>

        </main>

        <Footer />

      </div>

    </BrowserRouter>
  );
}

export default App;