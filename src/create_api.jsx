// src/api.js
const API_URL = 'http://localhost:8000';

export const signup = async (userData) => {
  const res = await fetch(`${API_URL}/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData)
  });
  return await res.json();
};

export const login = async (email, password) => {
  const res = await fetch(`${API_URL}/login?email=${email}&password=${password}`, {
    method: 'POST'
  });
  return await res.json();
}

