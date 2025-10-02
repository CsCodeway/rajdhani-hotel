import { useNavigate } from "react-router-dom";
import { QrReader } from "react-qr-reader";

const QRScannerPage = () => {
  const navigate = useNavigate();

  return (
    <div style={{ width: "100%", height: "100vh", textAlign: "center", paddingTop: "50px" }}>
      <h2>Scan your table QR code</h2>
      <div style={{ maxWidth: "400px", margin: "20px auto" }}>
        <QrReader
          onResult={(result, error) => {
           if (result) {
              navigate(`/customer-details?table=${result.text}`);
            }

            if (error) {
              console.error(error);
            }

          }}
          constraints={{ facingMode: "environment" }}
          style={{ width: "100%" }}
        />
      </div>
    </div>
  );
};

export default QRScannerPage;
