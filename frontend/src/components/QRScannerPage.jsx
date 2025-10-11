import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Html5Qrcode } from "html5-qrcode";

const QRScannerPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const scannerRef = useRef(null);

  useEffect(() => {
    const scannerId = "scanner-container";

    if (!scannerRef.current) {
      scannerRef.current = new Html5Qrcode(scannerId);
    }

    const html5QrCode = scannerRef.current;
    const onScanSuccess = async (decodedText) => {
      try {
        // Example QR format: rajdhani://table?num=10&token=abc123
        let tableNumber = null;

        // Try to parse from URL query
        if (decodedText.includes("num=")) {
          const urlParams = new URLSearchParams(decodedText.split("?")[1]);
          tableNumber = urlParams.get("num");
        } else if (decodedText.includes("table=")) {
          // Alternative QR format
          const urlParams = new URLSearchParams(decodedText.split("?")[1]);
          tableNumber = urlParams.get("table");
        } else {
          // Fallback — if QR only contains the number itself
          tableNumber = decodedText.trim();
        }

        if (!tableNumber) {
          alert("Invalid QR code — no table number found!");
          return;
        }

        // Navigate with only the clean table number
        navigate("/menu", { state: { table: tableNumber }, replace: true });

        await scannerRef.current.stop();
      } catch (error) {
        console.error("Error parsing QR:", error);
        alert("Something went wrong reading the QR.");
      }
    };

    const onScanError = (err) => {
      // ignore common decode errors
      if (
        !err.includes("NotFoundException") &&
        !err.includes("IndexSizeError")
      ) {
        console.error("Scanner error:", err);
      }
    };

    const startScanner = async () => {
      try {
        try {
          await html5QrCode.stop();
        } catch (error) {
          console.warn("Scanner was not running, skipping stop:", error);
        }

        try {
          await html5QrCode.clear();
        } catch (error) {
          console.warn("Scanner was not initialized, skipping clear:", error);
        }

        const cameras = await Html5Qrcode.getCameras();
        if (!cameras || cameras.length === 0) {
          console.error("No cameras found");
          return;
        }

        const backCamera =
          cameras.find((cam) => /back|rear|environment/i.test(cam.label)) ||
          cameras[0];

        await html5QrCode.start(
          { deviceId: { exact: backCamera.id } },
          { fps: 10, qrbox: 250 },
          onScanSuccess,
          onScanError
        );

        setLoading(false);
      } catch (error) {
        console.error(
          "Unable to start scanner. Make sure camera permissions are allowed and HTTPS is used.",
          error
        );
      }
    };

    startScanner();

    return () => {
      if (scannerRef.current) {
        (async () => {
          try {
            await scannerRef.current.stop();
          } catch (error) {
            console.warn("Scanner was not running, skipping stop:", error);
          }

          try {
            await scannerRef.current.clear();
          } catch (error) {
            console.warn("Scanner was not initialized, skipping clear:", error);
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
      <div
        id="scanner-container"
        style={{
          floag: "left",
          width: "100%",
        }}
      />
    </div>
  );
};
export default QRScannerPage;
