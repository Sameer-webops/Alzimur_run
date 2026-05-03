import { useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";

const OtpVerify = () => {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  // email passed from register page
  const email = location.state?.email;

  const handleVerify = async () => {
    try {
      await axios.post("http://localhost:4000/", {
        query: `
          mutation VerifyOTP($email: String!, $otp: String!) {
            verifyOTP(email: $email, otp: $otp)
          }
        `,
        variables: { email, otp },
      });

      alert("Email verified successfully 🎉");
      navigate("/login");

    } catch (err) {
      console.error(err);
      alert("Invalid or expired OTP");
    }
  };

  return (
    <div className="p-6">
      <h2>Enter OTP sent to {email}</h2>

      <input
        type="text"
        placeholder="Enter OTP"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        className="border p-2 mt-3"
      />

      <button
        onClick={handleVerify}
        className="bg-blue-500 text-white px-4 py-2 mt-4"
      >
        Verify OTP
      </button>
    </div>
  );
};

export default OtpVerify;