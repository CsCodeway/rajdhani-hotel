import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Html5Qrcode } from "html5-qrcode";

const QRScannerPage = () => {
  const navigate = useNavigate();
  const scannerRef = useRef(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const scannerId = "scanner-container";

    if (!scannerRef.current) scannerRef.current = new Html5Qrcode(scannerId);

    const html5QrCode = scannerRef.current;

    // Instead of validateQR, do simple parse
    const onScanSuccess = async (decodedText) => {
      try {
        if (!decodedText.includes("rajdhani://table?num=")) {
          alert("Invalid QR code!");
          return;
        }
        const urlParams = new URLSearchParams(decodedText.split("?")[1]);
        const tableNumber = urlParams.get("num");
        if (!tableNumber) {
          alert("Invalid QR code!");
          return;
        }
        // No backend validation, just navigate
        navigate("/customer-details", { state: { tableNumber }, replace: true });
        await html5QrCode.stop();
      } catch (error) {
        console.error("QR scan error:", error);
        alert("Something went wrong with QR scanning.");
      }
    };

    const onScanError = () => {
      // ignore minor decode errors
    };

    const startScanner = async () => {
      try {
        const cameras = await Html5Qrcode.getCameras();
        if (!cameras || cameras.length === 0) return;
        const backCamera =
          cameras.find((c) => /back|rear|environment/i.test(c.label)) ||
          cameras[0];

        await html5QrCode.start(
          { deviceId: { exact: backCamera.id } },
          { fps: 10, qrbox: 250 },
          onScanSuccess,
          onScanError
        );

        setLoading(false);
      } catch (err) {
        console.error("Failed to start scanner:", err);
      }
    };

    startScanner();

    return () => {
      if (scannerRef.current) {
        (async () => {
          try {
            await scannerRef.current.stop();
          } catch {
            console.error("Failed to stop scanner");
          }
          try {
            await scannerRef.current.clear();
          } catch {
            console.error("Failed to clear scanner");
          }
        })();
      }
    };
  }, [navigate]);

  return (
    <div
      style={{
        float: "left",
        width: "100%",
        height: "100dvh",
        maxWidth: "400px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "20px",
        margin: "0 auto",
        background: "#000",
        textAlign: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          marginTop: "20px",
          marginBottom: "30px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          color: "#fff",
          gap: "10px",
        }}
      >
        <h2>Scan your table QR code</h2>
        {loading && <p>Loading camera...</p>}
      </div>
      <div id="scanner-container" style={{ width: "100%" }} />
    </div>
  );
};

export default QRScannerPage;
