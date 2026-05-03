import { useState } from "react";

const Home = () => {
  const basePrice = 500; // event registration

  const [merchSelected, setMerchSelected] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const merchPrice = 300;

  const total =
    basePrice + (merchSelected ? merchPrice * quantity : 0);

  return (
    <div className="bg-gray-100">

      {/* HERO SECTION */}
      <section className="bg-gray-900 text-white py-20 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Run for Alzheimer’s 🏃
        </h1>
        <p className="max-w-xl mx-auto text-gray-300">
          Join us in spreading awareness and supporting those affected by Alzheimer’s.
        </p>

        <button className="mt-6 bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-lg">
          Register Now
        </button>
      </section>

      {/* EVENT DETAILS */}
      <section className="max-w-5xl mx-auto py-12 px-4 grid md:grid-cols-2 gap-8 items-center">

        <img
          src="https://images.unsplash.com/photo-1508609349937-5ec4ae374ebf"
          alt="event"
          className="rounded-xl shadow-md"
        />

        <div>
          <h2 className="text-2xl font-bold mb-3">Event Details</h2>
          <p className="text-gray-600 mb-2">
            📅 Date: 15th October 2026
          </p>
          <p className="text-gray-600 mb-2">
            📍 Location: Chennai
          </p>
          <p className="text-gray-600 mb-4">
            💰 Entry Fee: ₹{basePrice}
          </p>

          <p className="text-gray-700">
            Be part of a meaningful run to raise awareness and funds for Alzheimer’s care and research.
          </p>
        </div>
      </section>

      {/* MERCH + PAYMENT */}
      <section className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-6 mb-10">

        <h2 className="text-xl font-bold mb-4">
          Add Merchandise (Optional)
        </h2>

        {/* MERCH CARD */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 border p-4 rounded-xl">

          <div className="flex items-center gap-4">
            <img
              src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b"
              className="w-20 h-20 object-cover rounded-lg"
            />
            <div>
              <p className="font-semibold">Event T-Shirt</p>
              <p className="text-gray-500">₹{merchPrice}</p>
            </div>
          </div>

          {/* SELECT + QUANTITY */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={merchSelected}
              onChange={() => setMerchSelected(!merchSelected)}
            />

            {merchSelected && (
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-16 border rounded-lg p-1 text-center"
              />
            )}
          </div>
        </div>

        {/* TOTAL */}
        <div className="mt-6 flex justify-between items-center">
          <h3 className="text-lg font-semibold">
            Total: ₹{total}
          </h3>

          <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg">
            Buy Now
          </button>
        </div>
      </section>

    </div>
  );
};

export default Home;