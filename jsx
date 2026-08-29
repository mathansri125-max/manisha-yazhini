import React, { useMemo, useState, useEffect } from "react";

const MENU = {
  Meals: [
    { id: 1, name: "Rice Meal", price: 60 },
    { id: 2, name: "Lemon Rice", price: 50 },
    { id: 3, name: "Curd Rice", price: 45 },
  ],
  Snacks: [
    { id: 4, name: "Samosa", price: 15 },
    { id: 5, name: "Puffs", price: 20 },
    { id: 6, name: "Bajji", price: 25 },
  ],
  Drinks: [
    { id: 7, name: "Tea", price: 12 },
    { id: 8, name: "Coffee", price: 15 },
    { id: 9, name: "Fresh Juice", price: 30 },
  ],
};

const STEPS = ["Select", "Confirm", "Details", "Review", "Tracking"];

export default function App() {
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState("Meals");
  const [cart, setCart] = useState([]);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    department: "",
    room: "",
    deliveryMode: "Canteen Pickup",
  });
  const [errors, setErrors] = useState({});
  const [tracking, setTracking] = useState(0);

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  useEffect(() => {
    if (step !== 5) return;
    const timer = setInterval(() => {
      setTracking((prev) => Math.min(prev + 1, 3));
    }, 2000);
    return () => clearInterval(timer);
  }, [step]);

  const addToCart = (item) => {
    setCart((prev) => {
      const found = prev.find((x) => x.id === item.id);
      if (found) {
        return prev.map((x) =>
          x.id === item.id ? { ...x, qty: x.qty + 1 } : x
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const updateQty = (id, qty) => {
    if (qty <= 0) return removeItem(id);
    setCart((prev) => prev.map((x) => (x.id === id ? { ...x, qty } : x)));
  };

  const removeItem = (id) => setCart((prev) => prev.filter((x) => x.id !== id));

  const validateForm = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name required";
    if (!/^\d{10}$/.test(form.phone)) e.phone = "10 digit phone required";
    if (!form.department.trim()) e.department = "Department required";
    if (!form.room.trim()) e.room = "Room number required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const nextStep = () => {
    if (step === 3 && !validateForm()) return;
    setStep((prev) => Math.min(prev + 1, 5));
  };

  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  const currentMenu = MENU[category] || [];

  return (
    <div style={styles.app}>
      <div style={styles.container}>
        <h1 style={styles.title}>Smart Canteen</h1>
        <p style={styles.subtitle}>Zomato-style college canteen ordering</p>

        <div style={styles.stepper}>
          {STEPS.map((s, i) => (
            <div
              key={s}
              style={{
                ...styles.stepDot,
                background: step === i + 1 ? "#16a34a" : "#d1d5db",
                color: step === i + 1 ? "white" : "#111827",
              }}
            >
              {i + 1}. {s}
            </div>
          ))}
        </div>

        {step === 1 && (
          <div>
            <div style={styles.tabs}>
              {Object.keys(MENU).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  style={{
                    ...styles.tab,
                    background: category === cat ? "#16a34a" : "#f3f4f6",
                    color: category === cat ? "white" : "#111827",
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div style={styles.grid}>
              {currentMenu.map((item) => (
                <div key={item.id} style={styles.card}>
                  <h3>{item.name}</h3>
                  <p>₹{item.price}</p>
                  <button onClick={() => addToCart(item)} style={styles.button}>
                    Add +1
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2>Cart Review</h2>
            {cart.length === 0 ? (
              <p>No items added.</p>
            ) : (
              cart.map((item) => (
                <div key={item.id} style={styles.cartRow}>
                  <div>
                    <b>{item.name}</b>
                    <p>₹{item.price} x {item.qty}</p>
                  </div>
                  <div>
                    <button onClick={() => updateQty(item.id, item.qty - 1)}>
                      -
                    </button>
                    <button onClick={() => updateQty(item.id, item.qty + 1)}>
                      +
                    </button>
                    <button onClick={() => removeItem(item.id)}>Remove</button>
                  </div>
                </div>
              ))
            )}
            <h3>Total: ₹{total}</h3>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2>Delivery Details</h2>
            <input
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              style={styles.input}
            />
            {errors.name && <p style={styles.error}>{errors.name}</p>}

            <input
              placeholder="Phone Number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              style={styles.input}
            />
            {errors.phone && <p style={styles.error}>{errors.phone}</p>}

            <select
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
              style={styles.input}
            >
              <option value="">Select Department</option>
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
              <option value="EEE">EEE</option>
              <option value="MECH">MECH</option>
            </select>
            {errors.department && <p style={styles.error}>{errors.department}</p>}

            <input
              placeholder="Room / Block"
              value={form.room}
              onChange={(e) => setForm({ ...form, room: e.target.value })}
              style={styles.input}
            />
            {errors.room && <p style={styles.error}>{errors.room}</p>}

            <select
              value={form.deliveryMode}
              onChange={(e) => setForm({ ...form, deliveryMode: e.target.value })}
              style={styles.input}
            >
              <option>Canteen Pickup</option>
              <option>Classroom Delivery</option>
            </select>
          </div>
        )}

        {step === 4 && (
          <div>
            <div style={styles.warning}>
              Warning: Please confirm all items and details before placing the order.
            </div>
            <h2>Final Review</h2>
            <p>Name: {form.name}</p>
            <p>Phone: {form.phone}</p>
            <p>Department: {form.department}</p>
            <p>Room: {form.room}</p>
            <p>Mode: {form.deliveryMode}</p>
            <p>Total: ₹{total}</p>
          </div>
        )}

        {step === 5 && (
          <div>
            <h2>Live Tracking</h2>
            <div style={styles.timeline}>
              {["Order Placed", "Preparing", "On the Way", "Delivered"].map(
                (item, index) => (
                  <div
                    key={item}
                    style={{
                      ...styles.timelineItem,
                      background: tracking >= index ? "#dcfce7" : "#f3f4f6",
                    }}
                  >
                    {item}
                  </div>
                )
              )}
            </div>
            <p>Current Status: {["Placed", "Preparing", "On the Way", "Delivered"][tracking]}</p>
          </div>
        )}

        <div style={styles.actions}>
          <button onClick={prevStep} disabled={step === 1} style={styles.navBtn}>
            Back
          </button>
          {step < 5 ? (
            <button onClick={nextStep} style={styles.navBtn}>
              Next
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}

const styles = {
  app: { minHeight: "100vh", background: "#f8fafc", padding: 20, fontFamily: "Arial" },
  container: { maxWidth: 900, margin: "0 auto", background: "white", padding: 24, borderRadius: 16 },
  title: { margin: 0 },
  subtitle: { color: "#6b7280" },
  stepper: { display: "flex", flexWrap: "wrap", gap: 10, margin: "20px 0" },
  stepDot: { padding: "8px 12px", borderRadius: 999, fontSize: 14 },
  tabs: { display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" },
  tab: { border: "none", padding: "10px 14px", borderRadius: 10, cursor: "pointer" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 },
  card: { border: "1px solid #e5e7eb", borderRadius: 12, padding: 16 },
  button: { background: "#16a34a", color: "white", border: "none", padding: "8px 12px", borderRadius: 8 },
  cartRow: { display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #e5e7eb", padding: "12px 0" },
  input: { width: "100%", padding: 12, marginTop: 10, marginBottom: 6, borderRadius: 8, border: "1px solid #d1d5db" },
  error: { color: "crimson", marginTop: 0 },
  warning: { background: "#fef3c7", padding: 12, borderRadius: 10, marginBottom: 16 },
  timeline: { display: "grid", gap: 10, marginTop: 12 },
  timelineItem: { padding: 12, borderRadius: 10 },
  actions: { display: "flex", justifyContent: "space-between", marginTop: 24 },
  navBtn: { padding: "10px 16px", borderRadius: 10, border: "none", background: "#111827", color: "white", cursor: "pointer" },
};
