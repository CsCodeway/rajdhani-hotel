import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Html5Qrcode } from "html5-qrcode";

const QRScannerPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const scannerId = "scanner-container";
    const html5QrCode = new Html5Qrcode(scannerId);

    const startScanner = async () => {
      try {
        const cameras = await Html5Qrcode.getCameras();
        if (!cameras || cameras.length === 0) {
          console.error("No cameras found");
          return;
        }

        // pick back camera
        const backCamera =
          cameras.find((cam) => /back|rear|environment/i.test(cam.label)) ||
          cameras[0];

        await html5QrCode.start(
          { deviceId: { exact: backCamera.id } },
          { fps: 10, qrbox: 250 },
          (decodedText) => {
            // QR code found, stop scanner and navigate
            html5QrCode.stop().catch(console.error);
            navigate(`/customer-details?table=${decodedText}`);
          },
          (err) => {
            // Ignore harmless "NotFoundException" decode errors
            if (
              !err.includes("NotFoundException") &&
              !err.includes("IndexSizeError")
            ) {
              console.error("Real scanner error:", err);
            }
          }
        );

        setLoading(false);
      } catch (err) {
        console.error("Unable to start scanner:", err);
      }
    };

    startScanner();

    return () => {
      if (html5QrCode.getState() === "SCANNING") {
        html5QrCode.stop().catch(console.error);
      }
      html5QrCode.clear();
    };
  }, [navigate]);

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>Scan your table QR code</h2>
      {loading && <p>Loading camera...</p>}
      <div
        id="scanner-container"
        style={{
          width: "100%",
          maxWidth: "400px",
          height: "400px",
          margin: "20px auto",
          backgroundColor: "#000",
        }}
      />
    </div>
  );
};

export default QRScannerPage;
