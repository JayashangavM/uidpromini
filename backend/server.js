const express = require('express');
const cors = require('cors');
const { ObjectId } = require('mongodb');
const { connectToDatabase, getDatabase, closeConnection } = require('./src/database/mongodb');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }));
app.use(express.json());

// Test routes
const testRoutes = require('./src/database/routes/test');
app.use('/api/test-routes', testRoutes);

// Test route
app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend server is running!' });
});

// Vendors API
app.get('/api/vendors', async (req, res) => {
  try {
    const db = getDatabase();
    const vendors = await db.collection('vendors').find({}).toArray();
    res.json(vendors);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch vendors' });
  }
});

app.get('/api/vendors/:id', async (req, res) => {
  try {
    const db = getDatabase();
    const { id } = req.params;

    const vendor = await db.collection('vendors').findOne({ _id: new ObjectId(id) });

    if (!vendor) {
      return res.status(404).json({ error: 'Vendor not found' });
    }

    res.json(vendor);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch vendor' });
  }
});

app.post('/api/vendors', async (req, res) => {
  try {
    const db = getDatabase();
    const newVendor = { ...req.body, createdAt: new Date(), updatedAt: new Date() };
    const result = await db.collection('vendors').insertOne(newVendor);
    res.status(201).json({ ...newVendor, _id: result.insertedId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create vendor' });
  }
});

app.put('/api/vendors/:id', async (req, res) => {
  try {
    const db = getDatabase();
    const { id } = req.params;
    const updateData = { ...req.body, updatedAt: new Date() };

    // Remove _id from update data if it exists
    delete updateData._id;
    delete updateData.createdAt;

    const result = await db.collection('vendors').updateOne(
      { _id: new ObjectId(id) },
      { $set: updateData }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ error: 'Vendor not found' });
    }

    res.json({
      message: 'Vendor updated successfully',
      modifiedCount: result.modifiedCount
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update vendor' });
  }
});

// Bookings API
app.get('/api/bookings', async (req, res) => {
  try {
    const db = getDatabase();
    const bookings = await db.collection('bookings').find({}).toArray();
    res.json(bookings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
});

app.get('/api/bookings/:id', async (req, res) => {
  try {
    const db = getDatabase();
    const { id } = req.params;

    const booking = await db.collection('bookings').findOne({ _id: new ObjectId(id) });

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    res.json(booking);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch booking' });
  }
});

app.post('/api/bookings', async (req, res) => {
  try {
    const db = getDatabase();
    const newBooking = { ...req.body, createdAt: new Date(), updatedAt: new Date() };
    const result = await db.collection('bookings').insertOne(newBooking);
    res.status(201).json({ ...newBooking, _id: result.insertedId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create booking' });
  }
});

app.put('/api/bookings/:id', async (req, res) => {
  try {
    const db = getDatabase();
    const { id } = req.params;
    const updateData = { ...req.body, updatedAt: new Date() };

    // Remove _id from update data if it exists
    delete updateData._id;
    delete updateData.createdAt;

    const result = await db.collection('bookings').updateOne(
      { _id: new ObjectId(id) },
      { $set: updateData }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    res.json({
      message: 'Booking updated successfully',
      modifiedCount: result.modifiedCount
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update booking' });
  }
});

app.delete('/api/bookings/:id', async (req, res) => {
  try {
    const db = getDatabase();
    const { id } = req.params;

    const result = await db.collection('bookings').deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    res.json({ message: 'Booking deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete booking' });
  }
});

// Sales API
app.get('/api/sales', async (req, res) => {
  try {
    const db = getDatabase();
    const sales = await db.collection('sales').find({}).toArray();
    res.json(sales);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch sales' });
  }
});

app.get('/api/sales/:id', async (req, res) => {
  try {
    const db = getDatabase();
    const { id } = req.params;

    const sale = await db.collection('sales').findOne({ _id: new ObjectId(id) });

    if (!sale) {
      return res.status(404).json({ error: 'Sale not found' });
    }

    res.json(sale);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch sale' });
  }
});

app.post('/api/sales', async (req, res) => {
  try {
    const db = getDatabase();
    const newSale = { ...req.body, createdAt: new Date(), updatedAt: new Date() };
    const result = await db.collection('sales').insertOne(newSale);
    res.status(201).json({ ...newSale, _id: result.insertedId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create sale record' });
  }
});

app.put('/api/sales/:id', async (req, res) => {
  try {
    const db = getDatabase();
    const { id } = req.params;
    const updateData = { ...req.body, updatedAt: new Date() };

    // Remove _id from update data if it exists
    delete updateData._id;
    delete updateData.createdAt;

    const result = await db.collection('sales').updateOne(
      { _id: new ObjectId(id) },
      { $set: updateData }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ error: 'Sale not found' });
    }

    res.json({
      message: 'Sale updated successfully',
      modifiedCount: result.modifiedCount
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update sale' });
  }
});

app.delete('/api/sales/:id', async (req, res) => {
  try {
    const db = getDatabase();
    const { id } = req.params;

    const result = await db.collection('sales').deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'Sale not found' });
    }

    res.json({ message: 'Sale deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete sale' });
  }
});

// Feedback API
app.get('/api/feedback', async (req, res) => {
  try {
    const db = getDatabase();
    const feedback = await db.collection('feedback').find({}).toArray();
    res.json(feedback);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch feedback' });
  }
});

app.get('/api/feedback/:id', async (req, res) => {
  try {
    const db = getDatabase();
    const { id } = req.params;

    const feedbackItem = await db.collection('feedback').findOne({ _id: new ObjectId(id) });

    if (!feedbackItem) {
      return res.status(404).json({ error: 'Feedback not found' });
    }

    res.json(feedbackItem);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch feedback' });
  }
});

app.post('/api/feedback', async (req, res) => {
  try {
    const db = getDatabase();
    const newFeedback = { ...req.body, createdAt: new Date(), updatedAt: new Date() };
    const result = await db.collection('feedback').insertOne(newFeedback);
    res.status(201).json({ ...newFeedback, _id: result.insertedId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create feedback' });
  }
});

app.put('/api/feedback/:id', async (req, res) => {
  try {
    const db = getDatabase();
    const { id } = req.params;
    const updateData = { ...req.body, updatedAt: new Date() };

    // Remove _id from update data if it exists
    delete updateData._id;
    delete updateData.createdAt;

    const result = await db.collection('feedback').updateOne(
      { _id: new ObjectId(id) },
      { $set: updateData }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ error: 'Feedback not found' });
    }

    res.json({
      message: 'Feedback updated successfully',
      modifiedCount: result.modifiedCount
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update feedback' });
  }
});

app.delete('/api/feedback/:id', async (req, res) => {
  try {
    const db = getDatabase();
    const { id } = req.params;

    const result = await db.collection('feedback').deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'Feedback not found' });
    }

    res.json({ message: 'Feedback deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete feedback' });
  }
});

// Start server
async function startServer() {
  try {
    await connectToDatabase();
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('❌ Failed to start server:', err);
  }
}

startServer();
