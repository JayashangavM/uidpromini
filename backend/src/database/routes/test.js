const express = require('express');
const router = express.Router();
const { getDatabase } = require('../mongodb');

router.post('/add-vendor', async (req, res) => {
  try {
    const db = getDatabase();
    const newVendor = {
      name: 'Test Vendor',
      email: 'test@vendor.com',
      boothNumber: 101,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await db.collection('vendors').insertOne(newVendor);
    res.json({
      message: 'Vendor added successfully!',
      vendorId: result.insertedId,
      vendor: { ...newVendor, _id: result.insertedId }
    });
  } catch (err) {
    console.error('Error adding test vendor:', err);
    res.status(500).json({ error: err.message });
  }
});

router.get('/vendors', async (req, res) => {
  try {
    const db = getDatabase();
    const vendors = await db.collection('vendors').find({}).toArray();
    res.json(vendors);
  } catch (err) {
    console.error('Error fetching vendors:', err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
