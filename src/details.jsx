import { useState } from 'react';
import { supabase } from "./supabaseClient";

function Details({ cart, total }) {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("cod");
  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

async function handleSubmit(e) {
  e.preventDefault();
  if (loading) return;

  const cleaned = number.replace(/[\s-]/g, "");
  const isValid = /^(09\d{9}|\+639\d{9})$/.test(cleaned);

  if (!isValid) {
    setError("Maling format ng mobile number. Gamitin ang 09XXXXXXXXX o +639XXXXXXXXX.");
    return;
  }
  
  setError("");
 setLoading(true);

try {
  const { error: dbError } = await supabase.from("orders").insert({
    customer_name: name.trim(),
    customer_number: cleaned,
    address: address.trim(),
    payment,
    gcash_ref: payment === "gcash" ? reference.trim() : null,
    items: cart.map((item) => ({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
    })),
    total,
    
  });

  if (dbError) throw dbError;

  alert("Salamat! Na-place na ang order mo.");
  setName("");
  setNumber("");
  setAddress("");
  setPayment("cod");
} catch (err) {
  console.error(err);
  setError("May problema sa pag-save ng order. Subukan ulit.");
} finally {
  setLoading(false);
   setPayment("cod");
  setReference("");
}

}

const [reference, setReference] = useState("");

  return (
    <div>
       <form className="checkout-form" onSubmit={handleSubmit}>
        <h3 className="checkout-sub">Delivery Details</h3>

        <label className="field">
          <span className="field-label">Full Name</span>
          <input type="text" placeholder="Enter Your Name" required value={name}
          onChange={e => setName(e.target.value)}/>
        </label>

        <label className="field">
          <span className="field-label">Phone Number</span>
          <input type="tel" placeholder="Enter Your Number" required value={number} 
          onChange={e => setNumber(e.target.value)}/>
          {error && <p className="error">{error}</p>}
        </label>

        <label className="field">
          <span className="field-label">Delivery Address</span>
          <textarea rows="3" placeholder="Sabihin mo Address mo, Sabihin mo rin kung may gusto kang sabihin
          wala pa yung Gcash cash on Delivery muna " required value={address}
          onChange={(e) => setAddress(e.target.value)}></textarea>
        </label>

        <div className="field">
          <p className="field-label">Payment Method</p>
          <div className="pay-options">
            <label className="pay">
              <input type="radio" name="payment" value="cod" checked={payment === "cod"} 
              onChange={e => setPayment(e.target.value)} />
            <span>
  <svg className="pay-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="1.5" y="7.5" width="6" height="5.5" rx="1" />
    <circle cx="11.5" cy="5.2" r="1.7" />
    <path d="M11.2 7 L9.6 12.6" />
    <path d="M10.6 8.8 L15.4 10.8" />
    <path d="M9.8 12.6 L12.6 15.2 L12 17.5" />
    <path d="M15.4 10.8 L19 17.5" />
    <path d="M5 17.5h7.5l4.2-4.2" />
    <circle cx="5" cy="17.5" r="3" />
    <circle cx="19" cy="17.5" r="3" />
  </svg>
  Cash on Delivery
</span>
            </label>
            <label className="pay">
              <input type="radio" name="payment" value="gcash" checked={payment === "gcash"}
              onChange={e => setPayment(e.target.value)}/>
          <span>
  <svg className="pay-icon" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="11" fill="#0B6BFF" />
    <path d="M16.2 9.2A5 5 0 1 0 17 12.2h-4.2" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
  GCash
</span>
            </label>
          </div>

          {payment === "gcash" && (
            <div style={{ textAlign: "center" }}>
              <h3>Pay with GCash</h3>
              <img
                src="./Gcash.jpg"
                alt="GCash QR ng Brew & Bites"
                style={{ width: "100%", maxWidth: "280px" }}
              />
              <p>I-scan ang QR at bayaran ang eksaktong ₱{total}.</p>
              <input
                type="text"
                placeholder="GCash reference number"
                required
                value={reference}
                onChange={(e) => setReference(e.target.value)}
              />
            </div>
          )}
        </div>
        

       <button type="submit" disabled={loading} className="confirm-btn">
  {loading ? "Nagpoproseso..." : "Place Order"}
</button>
      </form>
    </div>
  );
}

export default Details;