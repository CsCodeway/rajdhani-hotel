import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import WelcomePage from "./components/WelcomePage";
import QRScanner from "./components/QRScannerPage";
import CustomerDetailsPage from "./components/CustomerDetailsPage";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/*" element={<WelcomePage />} />
        <Route path="/scanner" element={<QRScanner />} />
        <Route path="/customer-details" element={<CustomerDetailsPage />} />
      </Routes>
    </Router>
  );
};
export default App;
