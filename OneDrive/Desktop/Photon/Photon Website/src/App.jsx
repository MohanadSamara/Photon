import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home/Home';
import EatonDetails from './EatonDetails';
import RosiDetails from './RosiDetails';
import About from './About Us/About';
import AutomationSolutions from './AutomationSolutions/AutomationSolutions';
import Accessories from './AccessoriesMenu/Accessories';
import EatonProducts from './EatonProducts/EatonProducts';
import MultitekProducts from './MultitekProducts/MultitekProducts';
import GICProducts from './GICProducts/GICProducts';
import RosiProducts from './RosiProducts/RosiProducts';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
           <Route path="/" element={<Home />} />
           <Route path="/eaton" element={<EatonDetails />} />
           <Route path="/rosi" element={<RosiDetails />} />
           <Route path="/about" element={<About />} />
           <Route path="/automation-solutions" element={<AutomationSolutions />} />
           <Route path="/accessories" element={<Accessories />} />
           <Route path="/eaton-products" element={<EatonProducts />} />
           <Route path="/multitek-products" element={<MultitekProducts />} />
           <Route path="/gic-products" element={<GICProducts />} />
           <Route path="/rosi-products" element={<RosiProducts />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App
