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
}
}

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
              <span>Cash on Delivery</span>
            </label>
            <label className="pay">
              <input type="radio" name="payment" value="gcash" checked={payment === "gcash"}
              onChange={e => setPayment(e.target.value)}/>
              <span>GCash</span>
            </label>
          </div>
        </div>

       <button type="submit" disabled={loading} className="confirm-btn">
  {loading ? "Nagpoproseso..." : "Place Order"}
</button>
      </form>
    </div>
  );
}

export default Details;