import { events, campuses, registrations, partnerInquiries, newsletters } from '../data/store.js';

// Events
export const getEvents = (req, res) => {
  const { category, search, campus, featured } = req.query;
  let filtered = [...events];

  if (category && category !== 'All') {
    filtered = filtered.filter(e => e.category.toLowerCase() === category.toLowerCase());
  }

  if (campus) {
    filtered = filtered.filter(e => e.campus.toLowerCase().includes(campus.toLowerCase()));
  }

  if (featured !== undefined) {
    filtered = filtered.filter(e => e.featured === (featured === 'true'));
  }

  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(e =>
      e.title.toLowerCase().includes(q) ||
      e.description.toLowerCase().includes(q) ||
      e.campus.toLowerCase().includes(q) ||
      (e.tags && e.tags.some(t => t.toLowerCase().includes(q)))
    );
  }

  res.json({ success: true, count: filtered.length, data: filtered });
};

export const getEventById = (req, res) => {
  const event = events.find(e => e.id === parseInt(req.params.id));
  if (!event) {
    return res.status(404).json({ success: false, message: 'Event not found' });
  }
  res.json({ success: true, data: event });
};

export const registerForEvent = (req, res) => {
  const { eventId, studentName, email, campus, phone } = req.body;

  if (!eventId || !studentName || !email) {
    return res.status(400).json({ success: false, message: 'Please provide eventId, studentName, and email' });
  }

  const event = events.find(e => e.id === parseInt(eventId));
  if (!event) {
    return res.status(404).json({ success: false, message: 'Event not found' });
  }

  const newReg = {
    id: registrations.length + 1,
    eventId: parseInt(eventId),
    eventTitle: event.title,
    studentName,
    email,
    campus: campus || 'Independent',
    phone: phone || '',
    registeredAt: new Date().toISOString()
  };

  registrations.push(newReg);
  event.attendees = (event.attendees || 0) + 1;

  res.status(201).json({
    success: true,
    message: `Successfully registered for ${event.title}!`,
    data: newReg
  });
};

// Campuses
export const getCampuses = (req, res) => {
  res.json({ success: true, count: campuses.length, data: campuses });
};

export const getCampusById = (req, res) => {
  const campus = campuses.find(c => c.id === parseInt(req.params.id));
  if (!campus) {
    return res.status(404).json({ success: false, message: 'Campus not found' });
  }
  res.json({ success: true, data: campus });
};

// B2B Partnership Inquiries
export const submitPartnerInquiry = (req, res) => {
  const { companyName, contactName, email, phone, purpose, message } = req.body;

  if (!companyName || !contactName || !email) {
    return res.status(400).json({
      success: false,
      message: 'Please provide companyName, contactName, and email'
    });
  }

  const inquiry = {
    id: partnerInquiries.length + 1,
    companyName,
    contactName,
    email,
    phone: phone || '',
    purpose: purpose || 'General Partnership / Sponsorship / Recruitment',
    message: message || '',
    createdAt: new Date().toISOString()
  };

  partnerInquiries.push(inquiry);

  res.status(201).json({
    success: true,
    message: 'Partnership inquiry received. Our campus engagement team will contact you within 24 hours.',
    data: inquiry
  });
};

export const getPartnerInquiries = (req, res) => {
  res.json({ success: true, count: partnerInquiries.length, data: partnerInquiries });
};

// Newsletter Subscription
export const subscribeNewsletter = (req, res) => {
  const { email } = req.body;
  if (!email || !email.includes('@')) {
    return res.status(400).json({ success: false, message: 'Valid email address is required' });
  }

  const existing = newsletters.find(n => n.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return res.json({ success: true, message: 'You are already subscribed to campus updates!' });
  }

  const sub = {
    id: newsletters.length + 1,
    email,
    subscribedAt: new Date().toISOString()
  };
  newsletters.push(sub);

  res.status(201).json({
    success: true,
    message: 'Welcome aboard! You will receive top campus events and partner opportunities.',
    data: sub
  });
};

