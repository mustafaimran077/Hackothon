import React, { useEffect, useState } from "react";
import Navbar from "../../Components/Navbar/Navbar";

const Offers = () => {
  const [offers, setOffers] = useState([]);
  const [newOffer, setNewOffer] = useState({ title: "", discount: "" });

  useEffect(() => {
    fetchOffers();
  }, []);

  const fetchOffers = async () => {
    const res = await fetch("http://localhost:5000/offers");
    const data = await res.json();
    setOffers(data);
  };

  const handleAdd = async () => {
    if (!newOffer.title || !newOffer.discount) return;
    await fetch("http://localhost:5000/offers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: Date.now(),
        title: newOffer.title,
        discount: parseInt(newOffer.discount),
      }),
    });
    fetchOffers();
    setNewOffer({ title: "", discount: "" });
  };

  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/offers/${id}`, { method: "DELETE" });
    fetchOffers();
  };

  return (
    <>
    <Navbar/>
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Offer Management</h2>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Offer Title"
          className="border p-2 mr-2"
          value={newOffer.title}
          onChange={(e) => setNewOffer({ ...newOffer, title: e.target.value })}
        />
        <input
          type="number"
          placeholder="Discount %"
          className="border p-2 mr-2"
          value={newOffer.discount}
          onChange={(e) => setNewOffer({ ...newOffer, discount: e.target.value })}
        />
        <button
          onClick={handleAdd}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Add Offer
        </button>
      </div>

      <ul>
        {offers.map((offer) => (
          <li
            key={offer.id}
            className="flex justify-between border p-2 mb-2 rounded"
          >
            <span>
              {offer.title} - {offer.discount}% OFF
            </span>
            <button
              onClick={() => handleDelete(offer.id)}
              className="bg-red-600 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
    </>
  );
};

export default Offers;
