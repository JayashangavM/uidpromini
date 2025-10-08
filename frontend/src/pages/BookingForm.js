import React, { useState } from 'react';
import useAutoSave from '../hooks/useAutoSave';
import { bookingAPI } from '../api/api';

const BookingForm = () => {
    const [formData, setFormData] = useState({
        boothNumber: '',
        bookingDate: '',
        durationDays: '',
        amountPaid: '',
        boothLocation: '',
        boothType: '',
        boothSize: '',
        specialRequirements: '',
        contactPerson: '',
        phoneNumber: '',
        email: '',
        businessName: '',
        eventType: '',
        setupTime: '',
        breakdownTime: '',
        insuranceProvided: false,
        marketingMaterials: false,
        additionalNotes: '',
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState('');

    useAutoSave(formData, 'bookingForm');

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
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
                ...formData,
                durationDays: formData.durationDays ? parseInt(formData.durationDays) : 0,
                amountPaid: formData.amountPaid ? parseFloat(formData.amountPaid) : 0,
            };

            const response = await bookingAPI.createBooking(submitData);

            setSubmitMessage('✅ Booth booking submitted successfully!');
            console.log('Booking created:', response.data);

            // Reset form after successful submission
            setFormData({
                boothNumber: '',
                bookingDate: '',
                durationDays: '',
                amountPaid: '',
                boothLocation: '',
                boothType: '',
                boothSize: '',
                specialRequirements: '',
                contactPerson: '',
                phoneNumber: '',
                email: '',
                businessName: '',
                eventType: '',
                setupTime: '',
                breakdownTime: '',
                insuranceProvided: false,
                marketingMaterials: false,
                additionalNotes: '',
            });

        } catch (error) {
            console.error('Error submitting booking form:', error);
            setSubmitMessage('❌ Failed to submit booth booking. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="container mt-4">
            <h3>Booth Booking</h3>

            {submitMessage && (
                <div className={`alert ${submitMessage.includes('✅') ? 'alert-success' : 'alert-danger'} mt-3`}>
                    {submitMessage}
                </div>
            )}

            <form className="mt-3" onSubmit={handleSubmit}>
                {/* Basic Information */}
                <div className="row">
                    <div className="col-md-6">
                        <input
                            name="boothNumber"
                            placeholder="Booth Number"
                            onChange={handleChange}
                            className="form-control mb-2"
                            value={formData.boothNumber}
                            required
                        />
                    </div>
                    <div className="col-md-6">
                        <input
                            type="date"
                            name="bookingDate"
                            onChange={handleChange}
                            className="form-control mb-2"
                            value={formData.bookingDate}
                            required
                        />
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-6">
                        <input
                            type="number"
                            name="durationDays"
                            placeholder="Duration (Days)"
                            onChange={handleChange}
                            className="form-control mb-2"
                            value={formData.durationDays}
                            required
                        />
                    </div>
                    <div className="col-md-6">
                        <input
                            type="number"
                            name="amountPaid"
                            placeholder="Amount Paid"
                            onChange={handleChange}
                            className="form-control mb-2"
                            value={formData.amountPaid}
                            required
                        />
                    </div>
                </div>

                {/* Booth Details */}
                <h5 className="mt-3">Booth Details</h5>
                <div className="row">
                    <div className="col-md-4">
                        <select name="boothLocation" onChange={handleChange} className="form-control mb-2" value={formData.boothLocation} required>
                            <option value="">Select Location</option>
                            <option value="Main Hall">Main Hall</option>
                            <option value="Outdoor Area">Outdoor Area</option>
                            <option value="Food Court">Food Court</option>
                            <option value="Artisan Corner">Artisan Corner</option>
                            <option value="Exhibition Hall">Exhibition Hall</option>
                        </select>
                    </div>
                    <div className="col-md-4">
                        <select name="boothType" onChange={handleChange} className="form-control mb-2" value={formData.boothType} required>
                            <option value="">Booth Type</option>
                            <option value="Standard">Standard</option>
                            <option value="Corner">Corner</option>
                            <option value="Premium">Premium</option>
                            <option value="Food Truck">Food Truck</option>
                            <option value="Outdoor">Outdoor</option>
                        </select>
                    </div>
                    <div className="col-md-4">
                        <select name="boothSize" onChange={handleChange} className="form-control mb-2" value={formData.boothSize} required>
                            <option value="">Booth Size</option>
                            <option value="10x10">10x10 ft</option>
                            <option value="10x20">10x20 ft</option>
                            <option value="20x20">20x20 ft</option>
                            <option value="Custom">Custom Size</option>
                        </select>
                    </div>
                </div>

                {/* Contact & Business Information */}
                <h5 className="mt-3">Contact & Business Information</h5>
                <div className="row">
                    <div className="col-md-6">
                        <input
                            name="contactPerson"
                            placeholder="Contact Person"
                            onChange={handleChange}
                            className="form-control mb-2"
                            value={formData.contactPerson}
                            required
                        />
                    </div>
                    <div className="col-md-6">
                        <input
                            name="phoneNumber"
                            placeholder="Phone Number"
                            onChange={handleChange}
                            className="form-control mb-2"
                            value={formData.phoneNumber}
                            required
                        />
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-6">
                        <input
                            name="email"
                            placeholder="Email Address"
                            onChange={handleChange}
                            className="form-control mb-2"
                            value={formData.email}
                            required
                        />
                    </div>
                    <div className="col-md-6">
                        <input
                            name="businessName"
                            placeholder="Business Name"
                            onChange={handleChange}
                            className="form-control mb-2"
                            value={formData.businessName}
                            required
                        />
                    </div>
                </div>

                {/* Event & Timing */}
                <h5 className="mt-3">Event & Timing</h5>
                <div className="row">
                    <div className="col-md-6">
                        <select name="eventType" onChange={handleChange} className="form-control mb-2" value={formData.eventType} required>
                            <option value="">Event Type</option>
                            <option value="Craft Fair">Craft Fair</option>
                            <option value="Art Show">Art Show</option>
                            <option value="Food Festival">Food Festival</option>
                            <option value="Holiday Market">Holiday Market</option>
                            <option value="Farmers Market">Farmers Market</option>
                        </select>
                    </div>
                    <div className="col-md-6">
                        <input
                            type="time"
                            name="setupTime"
                            placeholder="Setup Time"
                            onChange={handleChange}
                            className="form-control mb-2"
                            value={formData.setupTime}
                            required
                        />
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-6">
                        <input
                            type="time"
                            name="breakdownTime"
                            placeholder="Breakdown Time"
                            onChange={handleChange}
                            className="form-control mb-2"
                            value={formData.breakdownTime}
                            required
                        />
                    </div>
                </div>

                {/* Special Requirements */}
                <h5 className="mt-3">Special Requirements</h5>
                <div className="row">
                    <div className="col-md-6">
                        <div className="form-check mb-2">
                            <input
                                type="checkbox"
                                name="insuranceProvided"
                                checked={formData.insuranceProvided}
                                onChange={handleChange}
                                className="form-check-input"
                            />
                            <label className="form-check-label">Insurance Provided</label>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="form-check mb-2">
                            <input
                                type="checkbox"
                                name="marketingMaterials"
                                checked={formData.marketingMaterials}
                                onChange={handleChange}
                                className="form-check-input"
                            />
                            <label className="form-check-label">Marketing Materials Needed</label>
                        </div>
                    </div>
                </div>

                <textarea
                    name="specialRequirements"
                    placeholder="Special Requirements (electricity, water, etc.)"
                    onChange={handleChange}
                    className="form-control mb-2"
                    rows="3"
                    value={formData.specialRequirements}
                ></textarea>

                <textarea
                    name="additionalNotes"
                    placeholder="Additional Notes"
                    onChange={handleChange}
                    className="form-control mb-2"
                    rows="2"
                    value={formData.additionalNotes}
                ></textarea>

                <button type="submit" className="btn btn-success" disabled={isSubmitting}>
                    {isSubmitting ? 'Submitting...' : 'Submit Booking'}
                </button>
            </form>
        </div>
    );
};

export default BookingForm;
