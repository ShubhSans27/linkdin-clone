import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { handleError } from "../util";  


export function Home() {
  const [form, setForm] = useState({
    shopName: "",
    shopAddress: "",
    productDescription: "",
    pickupAddress: "",
    deliveryAddress: "",
    customerPhone: "",
    paymentMethod: "COD",
    amount: "" 
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.customerPhone.trim()) {
      return handleError("Please fill the form properly");
    }

    if (form.paymentMethod === "Online") {
      const enteredAmount = parseFloat(form.amount);

      if (isNaN(enteredAmount) || enteredAmount <= 0) {
        return handleError("Please enter a valid amount for online payment");
      }

      try {
        const item = [
          {
            name: form.productDescription || "Custom Product",
            price: enteredAmount,
            quantity: 1
          }
        ];

        const response = await fetch("http://localhost:8080/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ item })
        });

        const result = await response.json();
        if (result.url) {
          window.location.href = result.url; 
        } else {
          alert("Failed to redirect to payment");
        }
      } catch (error) {
        console.error("Payment error:", error);
        alert("Payment failed");
      }
    } else {
      try {
        const response = await fetch("http://localhost:8080/auth/order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form)
        });

        const result = await response.json();
        if (result.success) {
          navigate("/next");
        } else {
          alert(result.msg || "Something went wrong");
        }
      } catch (error) {
        console.error("Order creation error:", error);
        alert("Failed to create order");
      }
    }
  };

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      <h2>Create Order</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="shopName"
          placeholder="Shop Name"
          value={form.shopName}
          onChange={handleChange}
          required
        /><br /><br />

        <input
          type="text"
          name="shopAddress"
          placeholder="Shop Address"
          value={form.shopAddress}
          onChange={handleChange}
          required
        /><br /><br />

        <textarea
          name="productDescription"
          placeholder="Product Description"
          value={form.productDescription}
          onChange={handleChange}
          required
        /><br /><br />

        <input
          type="text"
          name="pickupAddress"
          placeholder="Pickup Address"
          value={form.pickupAddress}
          onChange={handleChange}
          required
        /><br /><br />

        <input
          type="text"
          name="deliveryAddress"
          placeholder="Delivery Address"
          value={form.deliveryAddress}
          onChange={handleChange}
          required
        /><br /><br />

        <input
          type="text"
          name="customerPhone"
          placeholder="Customer Phone"
          value={form.customerPhone}
          onChange={handleChange}
          required
        /><br /><br />

        <label htmlFor="paymentMethod"><strong>Payment Method:</strong></label>
        <select
          name="paymentMethod"
          value={form.paymentMethod}
          onChange={handleChange}
          required
        >
          <option value="COD">Cash on Delivery</option>
          <option value="Online">Online Payment</option>
        </select>
        <br /><br />


        {form.paymentMethod === "Online" && (
          <>
            <input
              type="number"
              name="amount"
              placeholder="Enter Amount"
              value={form.amount}
              onChange={handleChange}
              required
            /><br /><br />
          </>
        )}

        <button type="submit">Create Order</button>
      </form>

      <div style={{ marginTop: "20px" }}>
        <button onClick={handleLogout}>Log Out</button>
      </div>
    </div>
  );
}
