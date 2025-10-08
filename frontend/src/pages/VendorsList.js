import React, { useState } from 'react';

// Simple in-memory vendors table for Manager/Admin
const initialVendors = [
  { id: 1, name: 'Vendor 1', business: 'Handmade Goods', email: 'vendor1@example.com', booth: 'A1' },
  { id: 2, name: 'Vendor 2', business: 'Art Studio', email: 'vendor2@example.com', booth: 'B3' },
  { id: 3, name: 'Vendor 3', business: 'Bakery', email: 'vendor3@example.com', booth: 'C2' },
];

const VendorsList = () => {
  const [vendors, setVendors] = useState(initialVendors);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  const startEdit = (v) => {
    setEditingId(v.id);
    setEditData({ ...v });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditData({});
  };

  const saveEdit = (id) => {
    setVendors(vendors.map(v => (v.id === id ? editData : v)));
    setEditingId(null);
    setEditData({});
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditData({ ...editData, [name]: value });
  };

  const deleteVendor = (id) => {
    if (!window.confirm('Delete this vendor?')) return;
    setVendors(vendors.filter(v => v.id !== id));
  };

  return (
    <div className="container mt-4">
      <h3>Vendors Management</h3>
      <p className="text-muted">Editable list for Manager / Admin. Connect to backend to persist changes.</p>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Name</th>
            <th>Business</th>
            <th>Email</th>
            <th>Booth</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {vendors.map(v => (
            <tr key={v.id}>
              <td>
                {editingId === v.id ? (
                  <input name="name" value={editData.name} onChange={handleChange} className="form-control" />
                ) : (
                  v.name
                )}
              </td>
              <td>
                {editingId === v.id ? (
                  <input name="business" value={editData.business} onChange={handleChange} className="form-control" />
                ) : (
                  v.business
                )}
              </td>
              <td>
                {editingId === v.id ? (
                  <input name="email" value={editData.email} onChange={handleChange} className="form-control" />
                ) : (
                  v.email
                )}
              </td>
              <td>
                {editingId === v.id ? (
                  <input name="booth" value={editData.booth} onChange={handleChange} className="form-control" />
                ) : (
                  v.booth
                )}
              </td>
              <td>
                {editingId === v.id ? (
                  <>
                    <button className="btn btn-sm btn-success me-2" onClick={() => saveEdit(v.id)}>Save</button>
                    <button className="btn btn-sm btn-secondary" onClick={cancelEdit}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button className="btn btn-sm btn-primary me-2" onClick={() => startEdit(v)}>Edit</button>
                    <button className="btn btn-sm btn-danger" onClick={() => deleteVendor(v.id)}>Delete</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default VendorsList;
