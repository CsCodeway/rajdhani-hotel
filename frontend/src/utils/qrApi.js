// src/utils/qrApi.js
export const generateQR = async (tableNumber) => {
  try {
    const res = await fetch("http://localhost:5000/api/qr/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json", // important!
      },
      body: JSON.stringify({ tableNumber }),
    });

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || "Failed to generate QR");
    }

    const data = await res.json();
    return data.qrData; // this is the string used to generate QR code
  } catch (error) {
    console.error("Error generating QR:", error.message);
    return null;
  }
};
