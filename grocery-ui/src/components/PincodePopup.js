import { useState } from "react";
import { validatePincode } from "../services/api";

function PincodePopup({ token, onSuccess, onClose }) {

  const [pincode, setPincode] = useState("");
  const [error, setError] = useState("");

  const handleCheck = async () => {
    try {
      const isValid = await validatePincode(pincode, token);

      if (!isValid) {
        setError("Invalid pincode");
        return;
      }

      // 🔥 STEP 2: FETCH ADDRESS FROM API
      const res = await fetch(`https://api.postalpincode.in/pincode/${pincode}`);
      const data = await res.json();

      if (
        !data ||
        data[0].Status !== "Success" ||
        !data[0].PostOffice
      ) {
        setError("Unable to fetch address");
        return;
      }

      const postOffice = data[0].PostOffice[0];

      const address = `${pincode}, ${postOffice.District}, ${postOffice.State}`;

      onSuccess(address);

    } catch (err) {
      console.error(err);
      setError("Something went wrong");
    }
  };

  return (
  <div className="popup-overlay">

    <div className="popup">

      <h3>Enter Delivery Pincode</h3>

      <input
        value={pincode}
        onChange={(e) => setPincode(e.target.value)}
        placeholder="Enter pincode"
      />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button onClick={handleCheck}>Check</button>

      <button onClick={onClose}>Close</button>

    </div>

  </div>
);
}

export default PincodePopup;