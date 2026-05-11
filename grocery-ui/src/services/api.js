const BASE_URL = "http://localhost:8080";

// LOGIN
export const login = async (data) => {
  return fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }).then(res => res.json());
};

// REGISTER
export const register = async (data) => {
  return fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }).then(res => res.text());
};

// GET PRODUCTS
export const getProducts = async () => { 
  return fetch(`${BASE_URL}/products`)
    .then(res => res.json());
};

// ADD TO CART
export const addToCart = async (data, token) => {
  return fetch(`${BASE_URL}/cart`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  }).then(res => res.json());
};

// GET CART
export const getCart = async (userId, token) => {
  return fetch(`${BASE_URL}/cart/${userId}`, {
    headers: { Authorization: `Bearer ${token}` },
  }).then(res => res.json());
};
// UPDATE CART ITEM
export const updateCartItem = async (id, quantity, token) => {
  return fetch(`${BASE_URL}/cart/${id}?quantity=${quantity}`, {
    method: "PUT",
    headers: { Authorization: `Bearer ${token}` },
  }).then(res => res.json());
};

// DELETE CART ITEM
export const deleteCartItem = async (id, token) => {
  return fetch(`${BASE_URL}/cart/item/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
// ✅ CLEAR FULL CART
export const clearCartByUser = async (userId, token) => {
  return fetch(`${BASE_URL}/cart/${userId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

// PLACE ORDER
export const placeOrder = async (userId, token) => {
  return fetch(`${BASE_URL}/orders/${userId}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  }).then(res => res.json());
};

// PAYMENT
export const makePayment = async (orderId, token) => {
  return fetch(`${BASE_URL}/payments/${orderId}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  }).then(res => res.json());
};

// TRACKING
export const getTracking = async (orderId, token) => {
  return fetch(`${BASE_URL}/tracking/${orderId}`, {
    headers: { Authorization: `Bearer ${token}` },
  }).then(res => res.json());
};

export const createRazorpayOrder = async (amount, token) => {
  const res = await fetch('http://localhost:8080/payment/create-order', {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ amount })
  });

  return res.json();
};

export const verifyPayment = async (paymentData, token) => {
  const res = await fetch('http://localhost:8080/payment/verify', {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(paymentData)
  });

  if (!res.ok) throw new Error("Verification failed");

  return res.text();
};

export const validatePincode = async (pincode, token) => {
  const res = await fetch(`${BASE_URL}/pincode/validate/${pincode}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  if (!res.ok) throw new Error("Invalid Please enter a valid pincode");

  return res.json(); // true / false
};