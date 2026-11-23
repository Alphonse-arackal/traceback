const API_BASE_URL = "http://localhost:5000/api";

// ============================================
// GET ALL ITEMS
// ============================================
export const getItems = async (filters = {}) => {
  const queryParams = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value) {
      queryParams.append(key, value);
    }
  });

  const url = `${API_BASE_URL}/items?${queryParams.toString()}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch items");
  }

  const data = await response.json();

  return data.items;
};

// ============================================
// GET SINGLE ITEM
// ============================================
export const getItemById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/items/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch item");
  }

  const data = await response.json();

  return data.item;
};

// ============================================
// CREATE ITEM
// ============================================
export const createItem = async (itemData) => {
  const response = await fetch(`${API_BASE_URL}/items`, {
    method: "POST",
    body: itemData,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to create item");
  }

  return data.item;
};

// ============================================
// UPDATE ITEM
// ============================================
export const updateItem = async (id, itemData) => {
  const response = await fetch(`${API_BASE_URL}/items/${id}`, {
    method: "PUT",
    body: itemData,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update item");
  }

  return data.item;
};

// ============================================
// DELETE ITEM
// ============================================
export const deleteItem = async (id) => {
  const response = await fetch(`${API_BASE_URL}/items/${id}`, {
    method: "DELETE",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to delete item");
  }

  return data;
};

// ============================================
// AUTHENTICATION API
// ============================================

// REGISTER USER
export const registerUser = async (userData) => {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Registration failed')
  }

  return data
}

// LOGIN USER
export const loginUser = async (userData) => {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Login failed')
  }

  return data
}