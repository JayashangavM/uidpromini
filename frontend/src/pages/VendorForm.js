import React, { useState } from 'react';
import useAutoSave from '../hooks/useAutoSave';
import { vendorAPI } from '../api/api';

const VendorForm = () => {
    const [formData, setFormData] = useState({
        vendorName: '',
        businessName: '',
        email: '',
        phone: '',
        category: '',
        boothSize: '',
        productList: '',
        address: '',
        city: '',
        state: '',
        zip: '',
        website: '',
        socialMedia: '',
        productImage: null,
        paymentMethod: '',
        preferredTime: '',
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState('');

    useAutoSave(formData, 'vendorForm');

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (files) {
            setFormData({ ...formData, [name]: files[0] });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitMessage('');

        try {
            // Prepare data for submission
            const submitData = {
                ...formData,
                productImage: formData.productImage ? formData.productImage.name : null,
            };

            const response = await vendorAPI.createVendor(submitData);

            setSubmitMessage('✅ Vendor registration submitted successfully!');
            console.log('Vendor created:', response.data);

            // Reset form after successful submission
            setFormData({
                vendorName: '',
                businessName: '',
                email: '',
                phone: '',
                category: '',
                boothSize: '',
                productList: '',
                address: '',
                city: '',
                state: '',
                zip: '',
                website: '',
                socialMedia: '',
                productImage: null,
                paymentMethod: '',
                preferredTime: '',
            });

        } catch (error) {
            console.error('Error submitting vendor form:', error);
            setSubmitMessage('❌ Failed to submit vendor registration. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="container mt-4">
            <h3>Vendor Registration</h3>

            {submitMessage && (
                <div className={`alert ${submitMessage.includes('✅') ? 'alert-success' : 'alert-danger'} mt-3`}>
                    {submitMessage}
                </div>
            )}

            <form className="mt-3" onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="vendorName"
                    placeholder="Vendor Name"
                    className="form-control mb-2"
                    onChange={handleChange}
                    value={formData.vendorName}
                    required
                />
                <input
                    type="text"
                    name="businessName"
                    placeholder="Business Name"
                    className="form-control mb-2"
                    onChange={handleChange}
                    value={formData.businessName}
                    required
                />
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    className="form-control mb-2"
                    onChange={handleChange}
                    value={formData.email}
                    required
                />
                <input
                    type="tel"
                    name="phone"
                    placeholder="Phone"
                    className="form-control mb-2"
                    onChange={handleChange}
                    value={formData.phone}
                    required
                />
                <select
                    name="category"
                    className="form-control mb-2"
                    onChange={handleChange}
                    value={formData.category}
                    required
                >
                    <option value="">Select Category</option>
                    <option value="Food">Food</option>
                    <option value="Handicraft">Handicraft</option>
                    <option value="Art">Art</option>
                    <option value="Clothing">Clothing</option>
                </select>
                <input
                    type="text"
                    name="boothSize"
                    placeholder="Booth Size"
                    className="form-control mb-2"
                    onChange={handleChange}
                    value={formData.boothSize}
                    required
                />
                <textarea
                    name="productList"
                    placeholder="Products List"
                    className="form-control mb-2"
                    onChange={handleChange}
                    value={formData.productList}
                    required
                ></textarea>
                <input
                    type="text"
                    name="address"
                    placeholder="Address"
                    className="form-control mb-2"
                    onChange={handleChange}
                    value={formData.address}
                    required
                />
                <input
                    type="text"
                    name="city"
                    placeholder="City"
                    className="form-control mb-2"
                    onChange={handleChange}
                    value={formData.city}
                    required
                />
                <input
                    type="text"
                    name="state"
                    placeholder="State"
                    className="form-control mb-2"
                    onChange={handleChange}
                    value={formData.state}
                    required
                />
                <input
                    type="text"
                    name="zip"
                    placeholder="ZIP Code"
                    className="form-control mb-2"
                    onChange={handleChange}
                    value={formData.zip}
                    required
                />
                <input
                    type="url"
                    name="website"
                    placeholder="Website URL"
                    className="form-control mb-2"
                    onChange={handleChange}
                    value={formData.website}
                />
                <input
                    type="text"
                    name="socialMedia"
                    placeholder="Social Media Link"
                    className="form-control mb-2"
                    onChange={handleChange}
                    value={formData.socialMedia}
                />
                <input
                    type="file"
                    name="productImage"
                    className="form-control mb-2"
                    onChange={handleChange}
                    accept="image/*"
                />
                <div className="mb-2">
                    <label>Payment Method:</label><br />
                    <input
                        type="radio"
                        name="paymentMethod"
                        value="Cash"
                        onChange={handleChange}
                        checked={formData.paymentMethod === 'Cash'}
                    /> Cash
                    <input
                        type="radio"
                        name="paymentMethod"
                        value="Card"
                        onChange={handleChange}
                        className="ms-3"
                        checked={formData.paymentMethod === 'Card'}
                    /> Card
                </div>
                <select
                    name="preferredTime"
                    className="form-control mb-2"
                    onChange={handleChange}
                    value={formData.preferredTime}
                    required
                >
                    <option value="">Preferred Booth Time</option>
                    <option value="Morning">Morning</option>
                    <option value="Afternoon">Afternoon</option>
                    <option value="Evening">Evening</option>
                </select>
                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? 'Submitting...' : 'Submit Registration'}
                </button>
            </form>
        </div>
    );
};

export default VendorForm;
