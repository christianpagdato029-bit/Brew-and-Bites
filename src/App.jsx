import { useState, useEffect, useRef } from "react";
import Details from "./details.jsx";
import "./App.css";
import "./home.css";
import "./menu.css";
import "./about.css";
import './contact.css'
import './cart.css'
import './placeorder.css'

function FadeUp({
  as: Tag = "div",
  children,
  className = "",
  delay = 0,
  ...props
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.15 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`fade-up ${visible ? "show" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...props}
    >
      {children}
    </Tag>
  );
}

function flyToCart(e) {
  const img = e.currentTarget.closest(".card").querySelector(".photo img");
  const target = document.querySelector(".order-btn");

  const from = img.getBoundingClientRect();
  const to = target.getBoundingClientRect();

  // kopya ng picture na nakapatong sa orihinal
  const clone = img.cloneNode();
  Object.assign(clone.style, {
    position: "fixed",
    top: `${from.top}px`,
    left: `${from.left}px`,
    width: `${from.width}px`,
    height: `${from.height}px`,
    margin: "0",
    objectFit: "cover",
    borderRadius: "12px",
    zIndex: "9999",
    pointerEvents: "none",
  });
  document.body.appendChild(clone);

  // layo mula gitna ng picture hanggang gitna ng button
  const x = to.left + to.width / 2 - (from.left + from.width / 2);
  const y = to.top + to.height / 2 - (from.top + from.height / 2);

  const flight = clone.animate(
    [
      { transform: "translate(0, 0) scale(1)", opacity: 1 },
      {
        transform: `translate(${x / 2}px, ${y / 2 - 80}px) scale(0.4)`,
        opacity: 1,
      },
      { transform: `translate(${x}px, ${y}px) scale(0.1)`, opacity: 0.5 },
    ],
    { duration: 800, easing: "ease-in" },
  );

  flight.onfinish = () => {
    clone.remove();
    target.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(1.15)" },
        { transform: "scale(1)" },
      ],
      { duration: 300 },
    );
  };
}

const menuItems = [
  {
    id: 1,
    name: "Butter Croissant",
    desc: "Flaky, buttery, and freshly baked.",
    price: 85,
    image: "/bread.jpg",
    category: "Pastries",
  },
  {
    id: 2,
    name: "Caramel Macchiato",
    desc: "Espresso with milk and caramel drizzle.",
    price: 140,
    image: "/letche.jpg",
    category: "Drinks",
  },
  {
    id: 3,
    name: "Matcha Latte",
    desc: "Creamy matcha with fresh milk.",
    price: 150,
    image: "/matchakit.jpg",
    category: "Drinks",
  },
  {
    id: 4,
    name: "Chicken Sandwich",
    desc: "Grilled chicken with lettuce and tomato.",
    price: 165,
    image: "/sandwitch.jpg",
    category: "Meals",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  const [category, setcategory] = useState("All");

  const filteredItems =
    category === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === category);

  const [cart, setcart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
  localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  function Addtocart(item) {
    const existing = cart.find((cartItem) => cartItem.id === item.id);

    if (existing) {
      setcart(
        cart.map((cartitem) =>
          cartitem.id === item.id
            ? { ...cartitem, quantity: cartitem.quantity + 1 }
            : cartitem,
        ),
      );
    } else {
      setcart([...cart, { ...item, quantity: 1 }]);
    }
  }

  const cartcount = cart.reduce((sum, cartitem) => sum + cartitem.quantity, 0);
  const total = cart.reduce(
    (sum, cartitem) => sum + cartitem.price * cartitem.quantity,
    0,
  );

  function Handleorder() {
   setshowcart(true);
  }

  const [showcart, setshowcart] = useState(false);

 function decreaseQty(id) {
  setcart(
    cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item
      ).filter((item) => item.quantity > 0)
  );
}

function Remove(id) {

  setcart(cart.filter(item => item.id !== id))
}

function clearCart() {
  setcart([]);
}

const [checkout, setcheckout] = useState(false);

function checkoutsystem() {
  setcheckout(true);
}


  return (
    <div className="app">
      <header>
        <div className="logo">
          <img src="/coffee-icon-transparent.svg" alt="Brew and Bites logo" />
          <span className="logo-divider"></span>
          <h1>
            <span className="logo-sub">
              Brew & Bites<br></br>— CAFÉ —
            </span>
          </h1>
        </div>

        <nav className={menuOpen ? "open" : ""}>
          <ul>
            <li>
              <a href="#home" onClick={closeMenu}>
                Home
              </a>
            </li>
            <li>
              <a href="#menu" onClick={closeMenu}>
                Menu
              </a>
            </li>
            <li>
              <a href="#about" onClick={closeMenu}>
                About
              </a>
            </li>
            <li>
              <a href="#contact" onClick={closeMenu}>
                Contact
              </a>
            </li>
          </ul>
        </nav>


   <button className="order-btn" onClick={Handleorder}>
          <img src="/cart-icon.svg" alt="Cart Logo" />
          Order Now ({cartcount})
        </button>

        <button
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>

      <div id="home">
        <div className="container1">
          <h1>Good Coffee. Great Food</h1>
          <h1>Brew & Bites</h1>
          <h2>-Cafe-</h2>
          <h3>Relax. Sip. Enjoy</h3>
          <p>
            A Cozy Cafe Where Great Coffee<br></br>
            Meets Delicious Bites.
          </p>

          <div className="button">
            <a href="#menu">
              <button>
                <img src="/coffee-icon-transparent.svg" />
                View Menu
              </button>
            </a>
            <a href="#about">
              <button>
                <img src="/info-icon.svg" />
                About us
              </button>
            </a>
          </div>
        </div>

        <FadeUp as="div" className="home-box">
          <div className="box1">
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M8.5 1.5c-.8.9-.8 1.7 0 2.5.5.6.5 1.1 0 1.7l1.1.9c1-1 1-2.2.1-3.2-.4-.5-.4-.9 0-1.4l-1.2-.5z" />
              <path d="M12.5 1.5c-.8.9-.8 1.7 0 2.5.5.6.5 1.1 0 1.7l1.1.9c1-1 1-2.2.1-3.2-.4-.5-.4-.9 0-1.4l-1.2-.5z" />
              <path d="M16.5 1.5c-.8.9-.8 1.7 0 2.5.5.6.5 1.1 0 1.7l1.1.9c1-1 1-2.2.1-3.2-.4-.5-.4-.9 0-1.4l-1.2-.5z" />
              <path d="M3 10h15v4.5a5.5 5.5 0 0 1-5.5 5.5h-4A5.5 5.5 0 0 1 3 14.5V10z" />
              <path d="M18 11h1.5a2.5 2.5 0 0 1 0 5H17.5v-1.8h2a.7.7 0 0 0 0-1.4H18V11z" />
              <rect x="2" y="20.5" width="18" height="1.8" rx=".9" />
            </svg>
            <p>
              Premium<br></br>Coffee
            </p>
          </div>
          <div className="box1">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M5 2v6a2.5 2.5 0 0 0 1.75 2.38V22h2V10.38A2.5 2.5 0 0 0 10.5 8V2h-1.25v5.5H8.1V2H6.9v5.5H6.25V2H5z" />
              <path d="M17.5 2C15.6 3.3 14.5 6 14.5 8.8c0 1.9.9 3.1 2 3.5V22h2V2h-1z" />
            </svg>
            <p>
              Delicious<br></br>Food
            </p>
          </div>
          <div className="box1">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M21 2C11 2 4 7 4 14.5c0 1.6.4 3 1.1 4.1L3 21.2l1.5 1.3 2.2-2.4c1 .5 2.2.8 3.5.8C18 20.9 21 12 21 2z" />
              <path
                d="M6 19C9 13 13 9 17 6"
                stroke="#4a2a12"
                stroke-width="1.2"
                fill="none"
                stroke-linecap="round"
              />
            </svg>
            <p>cozy Ambiance</p>
          </div>
          <div className="box1">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M12 21s-7.5-4.6-9.5-9.2C1.1 8.5 3 5 6.3 5c2 0 3.6 1.1 4.5 2.6.3.5.9.5 1.2 0C12.9 6.1 14.5 5 16.5 5c3.3 0 5.2 3.5 3.8 6.8C18.3 16.4 12 21 12 21z" />
            </svg>
            <p>Always Fresh</p>
          </div>
        </FadeUp>
      </div>

      <div id="menu">
        <div className="menu-page">
          <section className="hero">
            <p className="script">Our Menu</p>
            <h1>BREW & BITES CAFÉ</h1>
            <p className="tagline">Good food. Great mood.</p>
          </section>

          <main>
            <div className="filters">
              <button
                className={`filter ${category === "All" ? "active" : ""}`}
                onClick={() => setcategory("All")}
              >
                <span>☕</span> All
              </button>
              <button
                className={`filter ${category === "Pastries" ? "active" : ""}`}
                onClick={() => setcategory("Pastries")}
              >
                <span>🥐</span> Pastries
              </button>
              <button
                className={`filter ${category === "Drinks" ? "active" : ""}`}
                onClick={() => setcategory("Drinks")}
              >
                <span>🥤</span> Drinks
              </button>
              <button
                className={`filter ${category === "Meals" ? "active" : ""}`}
                onClick={() => setcategory("Meals")}
              >
                <span>🍴</span> Meals
              </button>
              <button
                className={`filter ${category === "Desserts" ? "active" : ""}`}
                onClick={() => setcategory("Desserts")}
              >
                <span>🍰</span> Desserts
              </button>
            </div>

            <div className="grid">
              {!filteredItems.length ? alert("Wala pang Available") : ""}
              {filteredItems.map((item, i) => (
                <FadeUp
                  as="article"
                  className="card"
                  key={item.id}
                  delay={i * 100}
                >
                  <div className="photo">
                    <img src={item.image} alt={item.name} />
                    <span className="price">₱{item.price}</span>
                  </div>
                  <h2>{item.name}</h2>
                  <p className="desc">{item.desc}</p>
                  <button
                    className="btn btn-dark"
                    onClick={(e) => {
                      Addtocart(item);
                      flyToCart(e);
                    }}
                  >
                    <img
                      src="/cart-icon.svg"
                      alt=""
                      width="18"
                      height="18"
                      style={{ filter: "brightness(0) invert(1)" }}
                    />
                    Add to Cart
                  </button>
                </FadeUp>
              ))}
            </div>
          </main>

          <section className="cta">
            <div>
              <p className="script">Craving something delicious?</p>
              <p>Order now and enjoy the best at BREW & BITES CAFÉ!</p>
            </div>
          </section>
        </div>
      </div>

      <div id="about">

        <div className="container3">

          <FadeUp as="img" src="/about.jpg"></FadeUp>
          <FadeUp as="div" className="about-box1">
            <h1>Our Story</h1>
            <p>
              t Brew & Bites Café, we believe that every great day begins with a
              good cup of coffee and delicious food. Our café was created with a
              simple vision: to bring people together in a warm and cozy space
              where they can relax, connect, and enjoy life's little moments.
              From freshly brewed coffee to delicious pastries and satisfying
              meals, every serving is prepared with care and passion. Whether
              you're catching up with friends, spending time with family,
              studying, working, or simply taking a break, we want every visit
              to feel special. More than just serving coffee and food, we aim to
              create meaningful experiences, one cup and one bite at a time.
            </p>
            <h2>Brew & Bites Café — Good Coffee, Great Food, Better Moments.</h2>
          </FadeUp>
              </div>
          
            <h1>-What Makes as Special?</h1>
              <FadeUp as="div" className="about-box2">
            
            <div>
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M8.5 1.5c-.8.9-.8 1.7 0 2.5.5.6.5 1.1 0 1.7l1.1.9c1-1 1-2.2.1-3.2-.4-.5-.4-.9 0-1.4l-1.2-.5z" />
              <path d="M12.5 1.5c-.8.9-.8 1.7 0 2.5.5.6.5 1.1 0 1.7l1.1.9c1-1 1-2.2.1-3.2-.4-.5-.4-.9 0-1.4l-1.2-.5z" />
              <path d="M16.5 1.5c-.8.9-.8 1.7 0 2.5.5.6.5 1.1 0 1.7l1.1.9c1-1 1-2.2.1-3.2-.4-.5-.4-.9 0-1.4l-1.2-.5z" />
              <path d="M3 10h15v4.5a5.5 5.5 0 0 1-5.5 5.5h-4A5.5 5.5 0 0 1 3 14.5V10z" />
              <path d="M18 11h1.5a2.5 2.5 0 0 1 0 5H17.5v-1.8h2a.7.7 0 0 0 0-1.4H18V11z" />
              <rect x="2" y="20.5" width="18" height="1.8" rx=".9" />
            </svg>
            <h1>Premium Coffee</h1>
            <p>Expertly Brewed<br></br>For Coffee Lovers</p>
            </div>
              <div>
                  <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M5 2v6a2.5 2.5 0 0 0 1.75 2.38V22h2V10.38A2.5 2.5 0 0 0 10.5 8V2h-1.25v5.5H8.1V2H6.9v5.5H6.25V2H5z" />
              <path d="M17.5 2C15.6 3.3 14.5 6 14.5 8.8c0 1.9.9 3.1 2 3.5V22h2V2h-1z" />
            </svg>
            <h1>Delicious Food</h1>
            <p>A Perfect Pairing<br></br>For Every Mood</p>
              </div>
              <div>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
  <path
    fillRule="evenodd"
    d="M6 4a2 2 0 0 0-2 2v4.1A3 3 0 0 0 2 13v4a1 1 0 0 0 1 1h1v2h2v-2h12v2h2v-2h1a1 1 0 0 0 1-1v-4a3 3 0 0 0-2-2.9V6a2 2 0 0 0-2-2H6zM6.5 11.5h11V13h-11z"
  />
</svg>
<h1>Cozy Ambiance</h1>
<p>Relax, Work And Enjoy</p>
              </div>
              <div>
                <svg
  width="40"
  height="40"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth="1.8"
  strokeLinejoin="round"
  strokeLinecap="round"
  aria-hidden="true"
>
  <path d="M6 3h12l4 6-10 12L2 9l4-6z" />
  <path d="M2 9h20" />
  <path d="M8 9l4 12 4-12" />
  <path d="M10 3 8 9" />
  <path d="M14 3l2 6" />
</svg>
<h1>Quality Service</h1>
<p>Always With The Smile</p>
              </div>
            
            <div>
              
            

          </div>

        </FadeUp>

      </div>

      <div id="contact">

              <div className="container4">
              <div className="about-box1">

                <h1>Get in Touch</h1>
                <p>Have Questions, Suggestions or Just want to Say hi?
                  We're Here For You
                </p>
                <FadeUp as="div"> <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
      </svg>
        <h3>Location</h3>
      <p>Matic matic sta.Barbara Pangasinan</p>
      </FadeUp>
      <FadeUp as="div">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1l-2.2 2.2z" />
      </svg>
       <h3>Phone</h3>
      <p>0985 4838 376</p>
      </FadeUp>
      <FadeUp as="div">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M3 5h18a1 1 0 0 1 1 1v.4l-10 6.3L2 6.4V6a1 1 0 0 1 1-1z" />
        <path d="M22 8.7V18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8.7l9.47 5.97a1 1 0 0 0 1.06 0L22 8.7z" />
      </svg>
         <h3>Email</h3>
            <a href="christianpagdato029@gmail.com">christianpagdato029@gmail.com</a>
      </FadeUp>
      <FadeUp as="div">
          <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3.5 2" />
      </svg>
         <h3>Opening Hours</h3>
      <p>Mon - Sun: 8:00 AM - 9:00 PM</p>
      </FadeUp>

              </div>
              <h1>Follow Us</h1>
              <div className="contact-icon">
                 <a href="https://www.facebook.com/christian.pagdato.789" target="_blank" rel="noreferrer" aria-label="Facebook" className="social-icon">
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21h3z" />
    </svg>
  </a>
  <a href="https://www.instagram.com/cheetah_argh/" target="_blank" rel="noreferrer" aria-label="Instagram" className="social-icon">
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  </a>
  <a href="https://www.tiktok.com/@christianpagdato29?lang=en" target="_blank" rel="noreferrer" aria-label="TikTok" className="social-icon">
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.6 3c.3 2.4 1.7 3.9 4 4.1v3a7.2 7.2 0 0 1-4-1.2v6.2a6 6 0 1 1-6-6c.3 0 .6 0 .9.1v3.1a3 3 0 1 0 2.1 2.8V3h3z" />
    </svg>
  </a>
              </div>
              </div>

      </div>

     {showcart && (
  <div className="cart-overlay">
    <div className="cart-panel">
      <div className="cart-head">
        <button type="button" className="cart-back" onClick={() => setshowcart(false)}>
          ← Back
        </button>
        <h2 className="cart-title">Your Cart</h2>
      </div>


      <div className="cart-list">
        {cart.map(item => {
          return (
            <div className="cart-item" key={item.id}>
              <img className="cart-img" src={item.image} alt={item.name} />

              <div className="cart-info">
                <h3>{item.name}</h3>
                <p>₱{item.price}</p>
              </div>

              <div className="qty">
                <button type="button" aria-label="Decrease quantity" onClick={() => decreaseQty(item.id)}>−</button>
                <span>{item.quantity}</span>
                <button type="button" aria-label="Increase quantity" onClick={() => Addtocart(item)}>+</button>
              </div>

              <p className="subtotal">
                <small>Subtotal</small>
                ₱{item.price * item.quantity}
              </p>

              <button type="button" className="remove-btn" onClick={() => Remove(item.id)}>Remove</button>
            </div>
          );
        })}
      </div>
    </div>
    <div className="cart-actions">
  <button type="button" className="clear-btn" onClick={clearCart}>
    Clear Cart
  </button>
</div>
<div className="last-session">
<h1>{cartcount}</h1>
<h2>Total: ₱{total}</h2>

<button className="place-btn" onClick={checkoutsystem}>Place order</button>
</div>
  </div>
)}

  {checkout && (
   <div className="checkout-overlay">
  <div className="checkout-panel">
    <div className="checkout-head">
      <button type="button" className="checkout-back" onClick={() => setcheckout(false)}>← Back</button>
      <h2 className="checkout-title">Checkout</h2>
    </div>

    <div className="checkout-body">
      <Details cart={cart} total={total} />
     

      <aside className="checkout-summary">
        <h3 className="summary-title">Order Summary</h3>

        <div className="summary-list">
          <div className="summary-row">
           {cart.map(item => {
            return (
              <div>
              <span>{item.name} x {item.quantity}</span>
              <span>₱{item.price}</span>
              </div>
            )
           })}
          </div>
        </div>

        <div className="summary-total">
          <span>{cartcount}</span>
          <strong>Total:{total}</strong>
        </div>
      </aside>
    </div>
  </div>
</div>
  )}

    </div>
  );
}
export default App;
