import { useNavigate } from "react-router-dom";
import logo from "../assets/images/logo-yellow.png";
import brandQr from "../assets/images/brand-qr.png";

const WelcomePage = () => {
  const navigate = useNavigate();
  return (
    <>
      <div className="welcome-info">
        <div className="container">
          <div className="welcome-info-inner">
            <div className="brand-block">
              <div className="brand-logo-wrap">
                <figure className="brand-logo welcome-brand-logo">
                  <img src={logo} alt="Logo" />
                </figure>
              </div>
              <div className="brand-label-block">
                <h1 className="brand-label welcome-brand-label">Rajdhani</h1>
                <p className="brand-label-pre welcome-brand-label-pre">Hotel</p>
              </div>
            </div>
            <div className="welcome-title-block">
              <h1 className="welcome-title">Welcome to Rajdhani Hotel</h1>
              <p className="welcome-title-pre">Order at your table</p>
            </div>
            <button
              className="btn welcome-btn"
              onClick={() => navigate("/scanner")}
            >
              <span className="btn-text welcome-btn-text">
                Start Your Order
              </span>
            </button>
            <div className="welcome-scanner-block">
              <p className="welcome-scanner-text">
                Scan to order from your table
              </p>
              <div className="welcome-scanner-icon">
                <figure className="welcome-scanner-figure">
                  <img src={brandQr} alt="brand qr" />
                </figure>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default WelcomePage;
