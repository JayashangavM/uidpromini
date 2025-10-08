import React, { useState } from 'react';
import useAutoSave from '../hooks/useAutoSave';
import { salesAPI } from '../api/api';

const SalesForm = () => {
    const [data, setData] = useState({
        date: '',
        totalSales: '',
        itemsSold: '',
        paymentMethod: '',
        customerType: '',
        productCategory: '',
        boothLocation: '',
        timeOfDay: '',
        discountApplied: '',
        taxAmount: '',
        customerName: '',
        customerEmail: '',
        customerPhone: '',
        notes: '',
        weatherCondition: '',
        eventDay: '',
        peakHours: false,
        promotionalItem: false,
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState('');

    useAutoSave(data, 'salesForm');

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setData({
            ...data,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitMessage('');

        try {
            // Convert string numbers to actual numbers
            const submitData = {
                ...data,
                totalSales: data.totalSales ? parseFloat(data.totalSales) : 0,
                itemsSold: data.itemsSold ? parseInt(data.itemsSold) : 0,
                discountApplied: data.discountApplied ? parseFloat(data.discountApplied) : 0,
                taxAmount: data.taxAmount ? parseFloat(data.taxAmount) : 0,
            };

            const response = await salesAPI.createSale(submitData);

            setSubmitMessage('✅ Sales data submitted successfully!');
            console.log('Sales record created:', response.data);

            // Reset form after successful submission
            setData({
                date: '',
                totalSales: '',
                itemsSold: '',
                paymentMethod: '',
                customerType: '',
                productCategory: '',
                boothLocation: '',
                timeOfDay: '',
                discountApplied: '',
                taxAmount: '',
                customerName: '',
                customerEmail: '',
                customerPhone: '',
                notes: '',
                weatherCondition: '',
                eventDay: '',
                peakHours: false,
                promotionalItem: false,
            });

        } catch (error) {
            console.error('Error submitting sales form:', error);
            setSubmitMessage('❌ Failed to submit sales data. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="container mt-4">
            <h3>Sales Tracking</h3>

            {submitMessage && (
                <div className={`alert ${submitMessage.includes('✅') ? 'alert-success' : 'alert-danger'} mt-3`}>
                    {submitMessage}
                </div>
            )}

            <form className="mt-3" onSubmit={handleSubmit}>
                {/* Basic Sales Information */}
                <div className="row">
                    <div className="col-md-6">
                        <label className="form-label">Date *</label>
                        <input
                            type="date"
                            name="date"
                            onChange={handleChange}
                            className="form-control mb-2"
                            value={data.date}
                            required
                        />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label">Time of Day</label>
                        <select name="timeOfDay" onChange={handleChange} className="form-control mb-2" value={data.timeOfDay}>
                            <option value="">Select Time</option>
                            <option value="Morning">Morning (9AM-12PM)</option>
                            <option value="Afternoon">Afternoon (12PM-5PM)</option>
                            <option value="Evening">Evening (5PM-9PM)</option>
                        </select>
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-6">
                        <label className="form-label">Total Sales ($) *</label>
                        <input
                            type="number"
                            name="totalSales"
                            placeholder="0.00"
                            step="0.01"
                            onChange={handleChange}
                            className="form-control mb-2"
                            value={data.totalSales}
                            required
                        />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label">Items Sold *</label>
                        <input
                            type="number"
                            name="itemsSold"
                            placeholder="Number of items"
                            onChange={handleChange}
                            className="form-control mb-2"
                            value={data.itemsSold}
                            required
                        />
                    </div>
                </div>

                {/* Payment & Transaction Details */}
                <h5 className="mt-3">Payment & Transaction Details</h5>
                <div className="row">
                    <div className="col-md-6">
                        <label className="form-label">Payment Method</label>
                        <select name="paymentMethod" onChange={handleChange} className="form-control mb-2" value={data.paymentMethod}>
                            <option value="">Select Payment Method</option>
                            <option value="Cash">Cash</option>
                            <option value="Credit Card">Credit Card</option>
                            <option value="Debit Card">Debit Card</option>
                            <option value="Mobile Payment">Mobile Payment (Apple Pay, etc.)</option>
                            <option value="Check">Check</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div className="col-md-6">
                        <label className="form-label">Discount Applied ($)</label>
                        <input
                            type="number"
                            name="discountApplied"
                            placeholder="0.00"
                            step="0.01"
                            onChange={handleChange}
                            className="form-control mb-2"
                            value={data.discountApplied}
                        />
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-6">
                        <label className="form-label">Tax Amount ($)</label>
                        <input
                            type="number"
                            name="taxAmount"
                            placeholder="0.00"
                            step="0.01"
                            onChange={handleChange}
                            className="form-control mb-2"
                            value={data.taxAmount}
                        />
                    </div>
                </div>

                {/* Product & Location Information */}
                <h5 className="mt-3">Product & Location Information</h5>
                <div className="row">
                    <div className="col-md-6">
                        <label className="form-label">Product Category</label>
                        <select name="productCategory" onChange={handleChange} className="form-control mb-2" value={data.productCategory}>
                            <option value="">Select Category</option>
                            <option value="Handmade Crafts">Handmade Crafts</option>
                            <option value="Jewelry">Jewelry</option>
                            <option value="Art">Art & Paintings</option>
                            <option value="Food">Food & Beverages</option>
                            <option value="Clothing">Clothing & Accessories</option>
                            <option value="Home Decor">Home Decor</option>
                            <option value="Toys">Toys & Games</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div className="col-md-6">
                        <label className="form-label">Booth Location</label>
                        <select name="boothLocation" onChange={handleChange} className="form-control mb-2" value={data.boothLocation}>
                            <option value="">Select Location</option>
                            <option value="Main Entrance">Main Entrance</option>
                            <option value="Food Court">Food Court</option>
                            <option value="Artisan Area">Artisan Area</option>
                            <option value="Outdoor Section">Outdoor Section</option>
                            <option value="Corner Booth">Corner Booth</option>
                        </select>
                    </div>
                </div>

                {/* Customer Information */}
                <h5 className="mt-3">Customer Information</h5>
                <div className="row">
                    <div className="col-md-6">
                        <label className="form-label">Customer Name</label>
                        <input
                            name="customerName"
                            placeholder="Customer Name"
                            onChange={handleChange}
                            className="form-control mb-2"
                            value={data.customerName}
                        />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label">Customer Email</label>
                        <input
                            type="email"
                            name="customerEmail"
                            placeholder="customer@example.com"
                            onChange={handleChange}
                            className="form-control mb-2"
                            value={data.customerEmail}
                        />
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-6">
                        <label className="form-label">Customer Phone</label>
                        <input
                            name="customerPhone"
                            placeholder="(555) 123-4567"
                            onChange={handleChange}
                            className="form-control mb-2"
                            value={data.customerPhone}
                        />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label">Customer Type</label>
                        <select name="customerType" onChange={handleChange} className="form-control mb-2" value={data.customerType}>
                            <option value="">Select Customer Type</option>
                            <option value="Regular">Regular Customer</option>
                            <option value="First Time">First Time Visitor</option>
                            <option value="Local">Local Resident</option>
                            <option value="Tourist">Tourist</option>
                            <option value="Wholesale">Wholesale Buyer</option>
                        </select>
                    </div>
                </div>

                {/* Event & Environmental Factors */}
                <h5 className="mt-3">Event & Environmental Factors</h5>
                <div className="row">
                    <div className="col-md-6">
                        <label className="form-label">Event Day</label>
                        <select name="eventDay" onChange={handleChange} className="form-control mb-2" value={data.eventDay}>
                            <option value="">Select Day</option>
                            <option value="Day 1">Day 1</option>
                            <option value="Day 2">Day 2</option>
                            <option value="Day 3">Day 3</option>
                            <option value="Opening Day">Opening Day</option>
                            <option value="Closing Day">Closing Day</option>
                        </select>
                    </div>
                    <div className="col-md-6">
                        <label className="form-label">Weather Condition</label>
                        <select name="weatherCondition" onChange={handleChange} className="form-control mb-2" value={data.weatherCondition}>
                            <option value="">Select Weather</option>
                            <option value="Sunny">Sunny</option>
                            <option value="Cloudy">Cloudy</option>
                            <option value="Rainy">Rainy</option>
                            <option value="Cold">Cold</option>
                            <option value="Hot">Hot</option>
                        </select>
                    </div>
                </div>

                {/* Additional Options */}
                <div className="row">
                    <div className="col-md-6">
                        <div className="form-check mb-2">
                            <input
                                type="checkbox"
                                name="peakHours"
                                checked={data.peakHours}
                                onChange={handleChange}
                                className="form-check-input"
                            />
                            <label className="form-check-label">Peak Hours Sale</label>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="form-check mb-2">
                            <input
                                type="checkbox"
                                name="promotionalItem"
                                checked={data.promotionalItem}
                                onChange={handleChange}
                                className="form-check-input"
                            />
                            <label className="form-check-label">Included Promotional Item</label>
                        </div>
                    </div>
                </div>

                {/* Notes */}
                <div className="mb-3">
                    <label className="form-label">Additional Notes</label>
                    <textarea
                        name="notes"
                        placeholder="Any additional notes about this sale..."
                        onChange={handleChange}
                        className="form-control"
                        rows="3"
                        value={data.notes}
                    ></textarea>
                </div>

                <button type="submit" className="btn btn-info" disabled={isSubmitting}>
                    {isSubmitting ? 'Submitting...' : 'Submit Sales Data'}
                </button>
            </form>
        </div>
    );
};

export default SalesForm;
