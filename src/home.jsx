import React, { useState } from "react";
import "./home.css";

import OrderBook from "./components/orderbook";
import OrderCancellation from "./components/OrderCancellation";
import TradeHistory from "./components/TradeHistory";
import MarketInfo from "./components/MarketInfo";
import EngineSelection from "./components/EngineSelection";

function Home({ onLogout }) {
  const [orders, setOrders] = useState([
    { orderId: 101, id: 101, side: "BUY", price: 250, quantity: 10 },
    { orderId: 102, id: 102, side: "BUY", price: 245, quantity: 15 },
    { orderId: 201, id: 201, side: "SELL", price: 255, quantity: 8 },
    { orderId: 202, id: 202, side: "SELL", price: 260, quantity: 12 }
  ]);

  const [trades, setTrades] = useState([
    {
      tradeId: 1,
      orderId: 101,
      side: "BUY",
      price: 250,
      quantity: 10,
      date: "2026-12-25 10:30 AM"
    }
  ]);

  const [message, setMessage] = useState("");

  // Place an order
  const handleOrderSubmit = (e) => {
    e.preventDefault();

    const form = e.currentTarget;

    const newOrder = {
      orderId: Number(form.elements.id.value),
      id: Number(form.elements.id.value),
      side: form.elements.side.value,
      price: Number(form.elements.price.value),
      quantity: Number(form.elements.quantity.value)
    };

    if (
      orders.some(order => order.orderId === newOrder.orderId)
    ) {
      setMessage("Order ID already exists!");
      return;
    }

    if (
      newOrder.orderId <= 0 ||
      newOrder.price <= 0 ||
      newOrder.quantity <= 0
    ) {
      setMessage("Please enter valid order details.");
      return;
    }

    setOrders(previous => [...previous, newOrder]);

    setMessage("Order placed successfully!");

    form.reset();
  };

  // Cancel an order
  const handleCancelOrder = (id) => {
    const exists = orders.some(
      order => order.orderId === Number(id)
    );

    if (!exists) {
      setMessage("Order ID not found!");
      return false;
    }

    setOrders(previous =>
      previous.filter(
        order => order.orderId !== Number(id)
      )
    );

    setMessage("Order cancelled successfully!");

    return true;
  };

  // Separate BUY and SELL orders
  const bids = orders
    .filter(order => order.side === "BUY")
    .sort((a, b) => b.price - a.price);

  const asks = orders
    .filter(order => order.side === "SELL")
    .sort((a, b) => a.price - b.price);

  // Calculate market information
  const bestBid = bids.length ? bids[0].price : null;
  const bestAsk = asks.length ? asks[0].price : null;

  const spread =
    bestBid !== null && bestAsk !== null
      ? bestAsk - bestBid
      : null;

  return (
    <div className="home-container">

      <h1>MatchBook</h1>
      <p>Exchange your trades seamlessly!</p>

      <h2>Welcome to MatchBook</h2>
      <p>Start exploring and managing your trades.</p>

      <button onClick={onLogout}>
        Logout
      </button>

      {/* Place Order */}
      <div className="order-container">

        <h2>Place Your Order</h2>

        <form onSubmit={handleOrderSubmit}>

          <label>Order ID</label>
          <input
            type="number"
            name="id"
            min="1"
            placeholder="Enter order ID"
            required
          />

          <label>Order Side</label>
          <select name="side" defaultValue="" required>
            <option value="" disabled>
              Select BUY or SELL
            </option>
            <option value="BUY">BUY</option>
            <option value="SELL">SELL</option>
          </select>

          <label>Price</label>
          <input
            type="number"
            name="price"
            min="0.01"
            step="any"
            placeholder="Enter price"
            required
          />

          <label>Quantity</label>
          <input
            type="number"
            name="quantity"
            min="1"
            step="1"
            placeholder="Enter quantity"
            required
          />

          <button type="submit">
            Place Order
          </button>

        </form>

        {message && (
          <p role="status">{message}</p>
        )}

      </div>

      {/* Order Book */}
      <OrderBook
        bids={bids}
        asks={asks}
      />

      {/* Order Cancellation */}
      <OrderCancellation
        orders={orders}
        onCancel={handleCancelOrder}
      />

      {/* Trade History */}
      <TradeHistory trades={trades} />

      {/* Market Information */}
      <MarketInfo
        bestBid={bestBid}
        bestAsk={bestAsk}
        spread={spread}
        totalTrades={trades.length}
        activeOrders={orders.length}
      />

      {/* Engine Selection */}
      <EngineSelection />

      {/* Refresh */}
      <button onClick={() => setMessage("Market data refreshed!")}>
        Refresh Market Data
      </button>

    </div>
  );
}

export default Home;