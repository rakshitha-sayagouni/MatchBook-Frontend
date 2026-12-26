import "./orderbook.css";

function OrderBook({ bids = [], asks = [] }) {
  return (
    <div className="orderbook-container">
      <h2>Order Book</h2>

      <div className="orderbook-sections">

        {/* BUY Orders */}
        <div className="bids-section">
          <h3>Buy Orders (Bids)</h3>

          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Price</th>
                <th>Remaining Quantity</th>
              </tr>
            </thead>

            <tbody>
              {bids.length > 0 ? (
                bids.map((order) => (
                  <tr key={order.orderId}>
                    <td>{order.orderId}</td>
                    <td>{order.price}</td>
                    <td>{order.quantity}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3">No buy orders available</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* SELL Orders */}
        <div className="asks-section">
          <h3>Sell Orders (Asks)</h3>

          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Price</th>
                <th>Remaining Quantity</th>
              </tr>
            </thead>

            <tbody>
              {asks.length > 0 ? (
                asks.map((order) => (
                  <tr key={order.orderId}>
                    <td>{order.orderId}</td>
                    <td>{order.price}</td>
                    <td>{order.quantity}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3">No sell orders available</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

export default OrderBook;