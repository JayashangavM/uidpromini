import React, { useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart, BarElement, CategoryScale, LinearScale } from 'chart.js';
import { CSVLink } from 'react-csv';
import { useAuth } from '../context/AuthContext';

Chart.register(BarElement, CategoryScale, LinearScale);

const sampleData = [
    { vendor: 'Vendor 1', sales: 1500, items: 120 },
    { vendor: 'Vendor 2', sales: 2000, items: 180 },
    { vendor: 'Vendor 3', sales: 1200, items: 100 },
    { vendor: 'Vendor 4', sales: 800, items: 90 },
    { vendor: 'Vendor 5', sales: 2200, items: 200 },
    { vendor: 'Vendor 6', sales: 1700, items: 150 },
];

const Reports = () => {
    const { role } = useAuth();
    const [filter, setFilter] = useState('');
    const [sortBy, setSortBy] = useState('vendor'); // 'vendor' or 'sales'
    const [sortOrder, setSortOrder] = useState('asc'); // 'asc' or 'desc'

    // Filter and sort data
    const filteredAndSorted = sampleData
        .filter(d => d.vendor.toLowerCase().includes(filter.toLowerCase()))
        .sort((a, b) => {
            let compareValue = 0;
            if (sortBy === 'vendor') {
                compareValue = a.vendor.localeCompare(b.vendor);
            } else if (sortBy === 'sales') {
                compareValue = a.sales - b.sales;
            }

            return sortOrder === 'desc' ? -compareValue : compareValue;
        });

    const chartData = {
        labels: filteredAndSorted.map(d => d.vendor),
        datasets: [{
            label: 'Total Sales',
            data: filteredAndSorted.map(d => d.sales),
            backgroundColor: '#4e73df'
        }],
    };

    const handleSort = (criteria) => {
        if (sortBy === criteria) {
            // If same criteria, toggle order
            setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
        } else {
            // New criteria, default to ascending
            setSortBy(criteria);
            setSortOrder('asc');
        }
    };

    return (
        <div className="container mt-4">
            <h3>{role === 'admin' ? 'Admin Reports' : role === 'manager' ? 'Manager Reports' : 'Reports'}</h3>

            <div className="row mb-3">
                <div className="col-md-6">
                    <input
                        type="text"
                        placeholder="Filter by vendor"
                        className="form-control"
                        value={filter}
                        onChange={e => setFilter(e.target.value)}
                    />
                </div>
                <div className="col-md-6">
                    <div className="btn-group" role="group">
                        <button
                            className={`btn ${sortBy === 'vendor' ? 'btn-primary' : 'btn-outline-primary'}`}
                            onClick={() => handleSort('vendor')}
                        >
                            Sort by Vendor {sortBy === 'vendor' && (sortOrder === 'asc' ? '↑' : '↓')}
                        </button>
                        <button
                            className={`btn ${sortBy === 'sales' ? 'btn-primary' : 'btn-outline-primary'}`}
                            onClick={() => handleSort('sales')}
                        >
                            Sort by Sales {sortBy === 'sales' && (sortOrder === 'asc' ? '↑' : '↓')}
                        </button>
                    </div>
                </div>
            </div>

            <Bar data={chartData} />

            <h5 className="mt-4">Sales Table</h5>
            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>
                            <button
                                className="btn btn-link p-0 text-decoration-none"
                                onClick={() => handleSort('vendor')}
                            >
                                Vendor {sortBy === 'vendor' && (sortOrder === 'asc' ? '↑' : '↓')}
                            </button>
                        </th>
                        <th>
                            <button
                                className="btn btn-link p-0 text-decoration-none"
                                onClick={() => handleSort('sales')}
                            >
                                Sales {sortBy === 'sales' && (sortOrder === 'asc' ? '↑' : '↓')}
                            </button>
                        </th>
                        <th>Items Sold</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredAndSorted.map((d, i) => (
                        <tr key={i}>
                            <td>{d.vendor}</td>
                            <td>${d.sales.toLocaleString()}</td>
                            <td>{d.items}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Admin & Manager: export available */}
            {(role === 'admin' || role === 'manager') && (
                <CSVLink data={filteredAndSorted} filename="vendor_sales.csv" className="btn btn-success mt-2">
                    Export CSV
                </CSVLink>
            )}
        </div>
    );
};

export default Reports;
