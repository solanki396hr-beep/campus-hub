const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const fetchEvents = async (params = {}) => {
  const query = new URLSearchParams(params).toString();
  const url = `${API_BASE}/events${query ? `?${query}` : ''}`;
  const res = await fetch(url);
  return res.json();
};

export const fetchCampuses = async () => {
  const res = await fetch(`${API_BASE}/campuses`);
  return res.json();
};

export const registerForEvent = async (registrationData) => {
  const res = await fetch(`${API_BASE}/events/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(registrationData),
  });
  return res.json();
};

export const submitPartnerInquiry = async (inquiryData) => {
  const res = await fetch(`${API_BASE}/partners/inquire`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(inquiryData),
  });
  return res.json();
};

export const subscribeNewsletter = async (email) => {
  const res = await fetch(`${API_BASE}/newsletter/subscribe`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });
  return res.json();
};

