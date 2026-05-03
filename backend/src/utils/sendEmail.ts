import nodemailer from "nodemailer";

export const sendOTP = async (email: string, otp: string) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "ramavatar8048@gmail.com", // 🔴 replace with your Gmail
      pass: "gcau czzz pwym ddgf", // 🔴 NOT normal password
    },
  });

  await transporter.sendMail({
    from: "ramavatar8048@gmail.com",
    to: email,
    subject: "Your OTP Code",
    text: `Your OTP is ${otp}`,
  });
  
};
