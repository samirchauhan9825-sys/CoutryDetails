import Home from "./Pages/Home"
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Header from "./Common/Header";
import Footer from "./Common/Footer";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Countries from "./Pages/Countries";
import Universities from "./Pages/Universities";
import Details from "./Pages/Details";
import SearchCountry from "./Pages/SearchCountry";

function App() {

  return (
    <>
      <BrowserRouter>
        <Header/>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/contact" element={<Contact/>}/>
          <Route path="/countries" element={<Countries/>}/>
          <Route path="/searchCountry" element={<SearchCountry/>} />
          <Route path="/universities" element={<Universities/>}/>
          <Route path="/details" element={<Details/>}/>
        </Routes>
        <Footer/>
      </BrowserRouter>
    </>
  )
}

export default App
