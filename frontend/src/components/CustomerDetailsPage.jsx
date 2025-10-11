import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import logo from "../assets/images/logo-yellow.png";
const CustomerDetailsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [tableNumber, setTableNumber] = useState("");

  useEffect(() => {
    if (location.state?.table) {
      setTableNumber(location.state.table);
      console.log("Table from QR:", location.state.table);
    } else {
      // If user tries to access without scanning → redirect back
      navigate("/scan");
    }
  }, [location, navigate]);
  return (
    <>
      <div className="customer-details-info">
        <div className="container">
          <div className="customer-details-info-inner">
            <div className="brand-block">
              <div className="brand-logo-wrap">
                <figure className="brand-logo">
                  <img src={logo} alt="Logo" />
                </figure>
              </div>
              <div className="brand-label-block">
                <h1 className="brand-label">Rajdhani</h1>
                <p className="brand-label-pre">Hotel</p>
              </div>
            </div>
            <div className="customer-details-block">
              <h1 className="customer-details-title">Enter Your Details</h1>
              <form className="customer-details-form">
                <div className="form-group">
                  <label className="form-label" htmlFor="name">
                    Name
                  </label>
                  <div className="form-input-group">
                    <input type="text" id="name" className="form-control" placeholder="Enter your name" />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="mobile-number">
                    Mobile Number
                  </label>
                  <div className="form-input-group">
                    <input type="tel" id="mobile-number" minLength={10} maxLength={10} className="form-control" placeholder="Enter your mobile number" />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="table-number">
                    Table Number
                  </label>
                  <div className="form-input-group">
                    <input type="tel" id="table-number" disabled className="form-control" value={tableNumber} placeholder={tableNumber} />
                  </div>
                </div>
                <button
                  type="submit"
                  className="btn customer-details-btn"
                  onClick={() => navigate("/menu")}
                >
                  <span className="btn-text">Proceed to Menu</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default CustomerDetailsPage;
