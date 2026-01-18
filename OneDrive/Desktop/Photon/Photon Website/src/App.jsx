import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home/Home';
import EatonDetails from './EatonDetails';
import RosiDetails from './RosiDetails';
import About from './About Us/About';
import AutomationSolutions from './AutomationSolutions/AutomationSolutions';
import Accessories from './Accessories/Accessories';
import ActivePower from './ActivePower/ActivePower';
import AcCurrent from './AcCurrent/AcCurrent';
import AcVoltage from './AcVoltage/AcVoltage';
import AlarmAnnunciators from './AlarmAnnunciators/AlarmAnnunciators';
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
           <Route path="/active-power" element={<ActivePower />} />
           <Route path="/ac-current" element={<AcCurrent />} />
           <Route path="/ac-voltage" element={<AcVoltage />} />
           <Route path="/alarm-annunciators" element={<AlarmAnnunciators />} />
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
