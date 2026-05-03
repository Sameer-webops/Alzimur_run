import { useEffect, useState } from "react";
import axios from "axios";
import { QRCodeCanvas } from "qrcode.react";

const Profile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.post(
          "http://localhost:4000/",
          {
            query: `
              query {
                me {
                  id
                  name
                  email
                }
              }
            `,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setUser(res.data.data.me);
      } catch (err) {
        console.error(err);
      }
    };

    fetchUser();
  }, []);

  if (!user) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <div className="bg-white shadow-lg rounded-2xl p-8 text-center w-full max-w-md">
        
        <h2 className="text-2xl font-bold mb-2">{user.name}</h2>
        <p className="text-gray-600 mb-6">{user.email}</p>

        {/* 🎯 QR CODE */}
        <div className="flex justify-center mb-4">
          <QRCodeCanvas
            value={JSON.stringify({
              id: user.id,
              name: user.name,
              email: user.email,
            })}
            size={180}
          />
        </div>

        <p className="text-sm text-gray-500">
          Show this QR at event entry
        </p>
      </div>
    </div>
  );
};

export default Profile;