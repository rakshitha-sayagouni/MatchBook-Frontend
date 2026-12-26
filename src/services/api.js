const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const responseText = await response.text();

  let data = null;
  if (responseText) {
    try {
      data = JSON.parse(responseText);
    } catch {
      data = responseText;
    }
  }

  if (!response.ok) {
    const message =
      typeof data === "object" && data?.message
        ? data.message
        : typeof data === "string"
          ? data
          : `Request failed (${response.status})`;

    throw new Error(message);
  }

  return data;
}

const api = {
  // Check whether the backend is running
  checkHealth() {
    return request("/api/health");
  },

  // Submit a new BUY or SELL order
  submitOrder(order) {
    return request("/api/orders", {
      method: "POST",
      body: JSON.stringify({
        id: Number(order.id),
        side: order.side,
        price: Number(order.price),
        quantity: Number(order.quantity),
      }),
    });
  },

  // Cancel an active order
  cancelOrder(id) {
    return request(`/api/orders/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
  },

  // Fetch the current order book
  getOrderBook() {
    return request("/api/orderbook");
  },

  // Fetch executed trades
  getTrades() {
    return request("/api/trades");
  },

  // Fetch best bid and ask
  getBestPrices() {
    return request("/api/market/best-prices");
  },
};

export default api;