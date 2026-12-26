import React from "react";
import "./TradeHistory.css";

function TradeHistory({ trades = [] }) {
  return (
    <div className="trade-history-container">
      <h2>Trade History</h2>

      <table>
        <thead>
          <tr>
            <th>Trade ID</th>
            <th>Order ID</th>
            <th>Side</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Date & Time</th>
          </tr>
        </thead>

        <tbody>
          {trades.length > 0 ? (
            trades.map((trade, index) => (
              <tr key={trade.tradeId || index}>
                <td>{trade.tradeId}</td>
                <td>{trade.orderId}</td>
                <td>{trade.side}</td>
                <td>{trade.price}</td>
                <td>{trade.quantity}</td>
                <td>{trade.date}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">No trades available</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TradeHistory;