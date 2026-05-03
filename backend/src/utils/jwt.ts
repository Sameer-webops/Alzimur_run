import jwt from "jsonwebtoken";

const SECRET = "MY_SECRET_KEY"; // ⚠️ later move to env

export const generateToken = (userId: number) => {
  return jwt.sign({ userId }, SECRET, {
    expiresIn: "7d",
  });
};

export const verifyToken = (token: string) => {
  try {
    return jwt.verify(token, SECRET);
  } catch (err) {
    throw new Error("Invalid token");
  }
};