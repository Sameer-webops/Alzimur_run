import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const Register = () => {

  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  const [form, setForm] = useState({
    name: "",
    gender: "",
    age: "",
    email: "",
    password: "",
    otp: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };



 const handleRegister = async () => {
  try {
    await axios.post("http://localhost:4000/", {
      query: `
        mutation Register($data: RegisterInput!) {
          register(data: $data)
        }
      `,
      variables: {
        data: {
          name: form.name,
          gender: form.gender,
          age: Number(form.age),
          email: form.email,
          password: form.password,
        },
      },
    });

    alert("OTP sent to your email 📧");

    // 👉 move to OTP step (NOT navigate)
    setStep(2);

  } catch (err) {
    console.error(err);
    alert(err.response?.data?.errors?.[0]?.message);
  }
};

  const handleVerifyOtp = async () => {
  try {
    await axios.post("http://localhost:4000/", {
      query: `
        mutation VerifyOTP($email: String!, $otp: String!) {
          verifyOTP(email: $email, otp: $otp)
        }
      `,
      variables: {
        email: form.email,
        otp: form.otp,
      },
    });

    alert("Email verified successfully 🎉");

    navigate("/login");

  } catch (err) {
    console.error(err);
    alert(err.response?.data?.errors?.[0]?.message);
  }
};
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">
          Register for Run 🏃
        </h2>

        {/* STEP 1: FORM */}
        {step === 1 && (
          <div className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>

            <input
              type="number"
              name="age"
              placeholder="Age"
              value={form.age}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            />

            <button
              onClick={handleRegister}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-lg transition"
            >
              Send OTP
            </button>
          </div>
        )}

        {/* STEP 2: OTP */}
        {step === 2 && (
          <div className="space-y-4">
            <p className="text-sm text-gray-600 text-center">
              OTP sent to <span className="font-semibold">{form.email}</span>
            </p>

            <input
              type="text"
              name="otp"
              placeholder="Enter OTP"
              value={form.otp}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg text-center tracking-widest"
            />

            <button
              onClick={handleVerifyOtp}
              className="w-full bg-green-500 hover:bg-green-600 text-white p-3 rounded-lg transition"
            >
              Verify & Register
            </button>

            <button
              onClick={() => setStep(1)}
              className="w-full text-sm text-gray-500 underline"
            >
              Edit Details
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Register;
