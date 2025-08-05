import { useState } from 'react';
import './App.css';
import Navbar from './Components/Navbar/Navbar';
import Head from './Components/Head/Head';
import Climate from './Components/Climate/Climate';
import Initiatives from './Components/Initiatives/Initiatives';
import Impact from './Components/Impact/Impact';
import GetInvolved from './Components/GetInvolved/GetInvolved';
import Footer from './Components/Footer/Footer';
import Updates from './Components/UpdateUs/Updates';
import About from './Components/About/About';
import Donate from './Components/Donate/Donate';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  const [count, setCount] = useState(0);

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Head />} />
        <Route path="/climate" element={<Climate />} />
        <Route path="/initiatives" element={<Initiatives />} />
        <Route path="/impact" element={<Impact />} />
        <Route path="/getinvolved" element={<GetInvolved />} />
        <Route path="/updates" element={<Updates />} />
        <Route path="/about" element={<About />} />
        <Route path="/donate" element={<Donate />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
