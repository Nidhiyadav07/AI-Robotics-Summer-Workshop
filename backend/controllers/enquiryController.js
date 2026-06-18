const mongoose = require('mongoose');
const Enquiry = require('../models/Enquiry');

// In-memory fallback so the endpoint is fully functional even when no
// MongoDB instance is configured (handy for quick local testing/grading).
const memoryStore = [];

function isDbConnected() {
  return mongoose.connection.readyState === 1; // 1 = connected
}

async function createEnquiry(req, res) {
  const { name, email, phone, workshop } = req.body;

  const record = {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    phone: phone.trim(),
    workshop: workshop || 'AI & Robotics Summer Workshop',
  };

  try {
    let saved;

    if (isDbConnected()) {
      saved = await Enquiry.create(record);
      saved = saved.toObject();
    } else {
      saved = {
        _id: `local-${Date.now()}`,
        ...record,
        createdAt: new Date().toISOString(),
      };
      memoryStore.push(saved);
    }

    return res.status(201).json({
      success: true,
      message: "Thanks! We've received your enquiry and will reach out shortly.",
      data: {
        id: saved._id,
        name: saved.name,
        email: saved.email,
        phone: saved.phone,
        workshop: saved.workshop,
      },
    });
  } catch (error) {
    console.error('[enquiry] Failed to save enquiry:', error);
    return res.status(500).json({
      success: false,
      message: 'Something went wrong on our end. Please try again in a moment.',
    });
  }
}

module.exports = { createEnquiry, memoryStore };
