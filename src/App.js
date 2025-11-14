
import "./App.css"
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './Screen/Home';
import Header from './Main/Header';
import Footer from './Main/Footer';
import Shop from './Screen/Shop';
import ContactUs from "./Screen/ContactUs";
import ScrollToTop from "./ScrollToTop";

function App() {
  return (
    <>
      <BrowserRouter>
        <ScrollToTop />
        <Header />
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/our-shop" element={<Shop />}></Route>
          <Route path="/contactus" element={<ContactUs />}></Route>
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
