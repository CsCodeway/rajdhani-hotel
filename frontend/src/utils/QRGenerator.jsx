import { useState } from "react";
import { generateQR } from "../utils/qrApi";

const QRGenerator = () => {
  const [table, setTable] = useState("");
  const [qrData, setQrData] = useState("");

  const handleGenerate = async () => {
    if (!table) return alert("Enter table number");
    const data = await generateQR(table);
    if (data) setQrData(data);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter table number"
        value={table}
        onChange={(e) => setTable(e.target.value)}
      />
      <button onClick={handleGenerate}>Generate QR</button>

      {qrData && (
        <div>
          <p>QR Data: {qrData}</p>
          <img
            src={`https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(qrData)}&size=150x150`}
            alt="QR"
          />
        </div>
      )}
    </div>
  );
};

export default QRGenerator;
