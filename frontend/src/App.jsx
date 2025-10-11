import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import WelcomePage from "./components/WelcomePage";
import QRScanner from "./components/QRScannerPage";
import CustomerDetailsPage from "./components/CustomerDetailsPage";
import QRGenerator from "./utils/QRGenerator";
import MenuPage from "./components/MenuPage";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/*" element={<WelcomePage />} />
        <Route path="/scanner" element={<QRScanner />} />
        <Route path="/customer-details" element={<CustomerDetailsPage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/qr-generate" element={<QRGenerator />} />
      </Routes>
    </Router>
  );
};
export default App;
