import React, { useState } from 'react';
import useAutoSave from '../hooks/useAutoSave';
import { feedbackAPI } from '../api/api';

const FeedbackForm = () => {
    const [feedback, setFeedback] = useState({
        name: '',
        email: '',
        phone: '',
        feedbackType: '',
        rating: '',
        eventDate: '',
        boothNumber: '',
        category: '',
        wouldRecommend: '',
        visitFrequency: '',
        ageGroup: '',
        gender: '',
        location: '',
        contactPreference: '',
        newsletterSignup: false,
        followUpContact: false,
        message: '',
        suggestions: '',
        improvements: '',
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState('');

    useAutoSave(feedback, 'feedbackForm');

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFeedback({
            ...feedback,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitMessage('');

        try {
            // Convert rating string to number
            const submitData = {
                ...feedback,
                rating: feedback.rating ? parseInt(feedback.rating) : 0,
            };

            const response = await feedbackAPI.createFeedback(submitData);

            setSubmitMessage('✅ Feedback submitted successfully!');
            console.log('Feedback created:', response.data);

            // Reset form after successful submission
            setFeedback({
                name: '',
                email: '',
                phone: '',
                feedbackType: '',
                rating: '',
                eventDate: '',
                boothNumber: '',
                category: '',
                wouldRecommend: '',
                visitFrequency: '',
                ageGroup: '',
                gender: '',
                location: '',
                contactPreference: '',
                newsletterSignup: false,
                followUpContact: false,
                message: '',
                suggestions: '',
                improvements: '',
            });

        } catch (error) {
            console.error('Error submitting feedback form:', error);
            setSubmitMessage('❌ Failed to submit feedback. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="container mt-4">
            <h3>Vendor Feedback</h3>

            {submitMessage && (
                <div className={`alert ${submitMessage.includes('✅') ? 'alert-success' : 'alert-danger'} mt-3`}>
                    {submitMessage}
                </div>
            )}

            <form className="mt-3" onSubmit={handleSubmit}>
                {/* Personal Information */}
                <h5>Personal Information</h5>
                <div className="row">
                    <div className="col-md-6">
                        <input
                            name="name"
                            placeholder="Your Name *"
                            onChange={handleChange}
                            className="form-control mb-2"
                            value={feedback.name}
                            required
                        />
                    </div>
                    <div className="col-md-6">
                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address *"
                            onChange={handleChange}
                            className="form-control mb-2"
                            value={feedback.email}
                            required
                        />
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-6">
                        <input
                            name="phone"
                            placeholder="Phone Number"
                            onChange={handleChange}
                            className="form-control mb-2"
                            value={feedback.phone}
                        />
                    </div>
                    <div className="col-md-6">
                        <select name="ageGroup" onChange={handleChange} className="form-control mb-2" value={feedback.ageGroup}>
                            <option value="">Age Group</option>
                            <option value="Under 18">Under 18</option>
                            <option value="18-25">18-25</option>
                            <option value="26-35">26-35</option>
                            <option value="36-45">36-45</option>
                            <option value="46-55">46-55</option>
                            <option value="56-65">56-65</option>
                            <option value="Over 65">Over 65</option>
                        </select>
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-6">
                        <select name="gender" onChange={handleChange} className="form-control mb-2" value={feedback.gender}>
                            <option value="">Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Non-binary">Non-binary</option>
                            <option value="Prefer not to say">Prefer not to say</option>
                        </select>
                    </div>
                    <div className="col-md-6">
                        <input
                            name="location"
                            placeholder="Your Location (City, State)"
                            onChange={handleChange}
                            className="form-control mb-2"
                            value={feedback.location}
                        />
                    </div>
                </div>

                {/* Event & Visit Information */}
                <h5 className="mt-3">Event & Visit Information</h5>
                <div className="row">
                    <div className="col-md-6">
                        <input
                            type="date"
                            name="eventDate"
                            placeholder="Event Date"
                            onChange={handleChange}
                            className="form-control mb-2"
                            value={feedback.eventDate}
                        />
                    </div>
                    <div className="col-md-6">
                        <input
                            name="boothNumber"
                            placeholder="Booth Number (if applicable)"
                            onChange={handleChange}
                            className="form-control mb-2"
                            value={feedback.boothNumber}
                        />
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-6">
                        <select name="visitFrequency" onChange={handleChange} className="form-control mb-2" value={feedback.visitFrequency}>
                            <option value="">How often do you visit craft fairs?</option>
                            <option value="First time">First time</option>
                            <option value="Occasionally">Occasionally (1-2 times per year)</option>
                            <option value="Regularly">Regularly (3-5 times per year)</option>
                            <option value="Frequently">Frequently (6+ times per year)</option>
                        </select>
                    </div>
                    <div className="col-md-6">
                        <select name="feedbackType" onChange={handleChange} className="form-control mb-2" value={feedback.feedbackType}>
                            <option value="">Type of Feedback</option>
                            <option value="General">General Feedback</option>
                            <option value="Complaint">Complaint</option>
                            <option value="Suggestion">Suggestion</option>
                            <option value="Praise">Praise</option>
                            <option value="Vendor Specific">Vendor Specific</option>
                        </select>
                    </div>
                </div>

                {/* Rating & Experience */}
                <h5 className="mt-3">Rating & Experience</h5>
                <div className="row">
                    <div className="col-md-6">
                        <label className="form-label">Overall Rating *</label>
                        <select name="rating" onChange={handleChange} className="form-control mb-2" value={feedback.rating} required>
                            <option value="">Rate your experience (1-5)</option>
                            <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
                            <option value="4">⭐⭐⭐⭐ Very Good</option>
                            <option value="3">⭐⭐⭐ Good</option>
                            <option value="2">⭐⭐ Fair</option>
                            <option value="1">⭐ Poor</option>
                        </select>
                    </div>
                    <div className="col-md-6">
                        <label className="form-label">Would you recommend this event?</label>
                        <select name="wouldRecommend" onChange={handleChange} className="form-control mb-2" value={feedback.wouldRecommend}>
                            <option value="">Select</option>
                            <option value="Definitely">Definitely</option>
                            <option value="Probably">Probably</option>
                            <option value="Maybe">Maybe</option>
                            <option value="Probably not">Probably not</option>
                            <option value="Definitely not">Definitely not</option>
                        </select>
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-6">
                        <select name="category" onChange={handleChange} className="form-control mb-2" value={feedback.category}>
                            <option value="">What did you like most?</option>
                            <option value="Vendors">Vendor Selection</option>
                            <option value="Location">Location/Venue</option>
                            <option value="Atmosphere">Atmosphere</option>
                            <option value="Food">Food & Beverages</option>
                            <option value="Entertainment">Entertainment</option>
                            <option value="Parking">Parking</option>
                            <option value="Organization">Organization</option>
                        </select>
                    </div>
                </div>

                {/* Detailed Feedback */}
                <h5 className="mt-3">Detailed Feedback</h5>
                <div className="mb-3">
                    <label className="form-label">Your Feedback *</label>
                    <textarea
                        name="message"
                        placeholder="Please share your detailed feedback..."
                        onChange={handleChange}
                        className="form-control"
                        rows="4"
                        value={feedback.message}
                        required
                    ></textarea>
                </div>

                <div className="mb-3">
                    <label className="form-label">Suggestions for Improvement</label>
                    <textarea
                        name="suggestions"
                        placeholder="What would you suggest to improve the event?"
                        onChange={handleChange}
                        className="form-control"
                        rows="3"
                        value={feedback.suggestions}
                    ></textarea>
                </div>

                <div className="mb-3">
                    <label className="form-label">Areas that need improvement</label>
                    <textarea
                        name="improvements"
                        placeholder="What areas do you think need the most improvement?"
                        onChange={handleChange}
                        className="form-control"
                        rows="3"
                        value={feedback.improvements}
                    ></textarea>
                </div>

                {/* Contact & Follow-up */}
                <h5 className="mt-3">Contact & Follow-up</h5>
                <div className="row">
                    <div className="col-md-6">
                        <select name="contactPreference" onChange={handleChange} className="form-control mb-2" value={feedback.contactPreference}>
                            <option value="">Preferred Contact Method</option>
                            <option value="Email">Email</option>
                            <option value="Phone">Phone</option>
                            <option value="No Contact">No further contact</option>
                        </select>
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-6">
                        <div className="form-check mb-2">
                            <input
                                type="checkbox"
                                name="newsletterSignup"
                                checked={feedback.newsletterSignup}
                                onChange={handleChange}
                                className="form-check-input"
                            />
                            <label className="form-check-label">Subscribe to newsletter for updates</label>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="form-check mb-2">
                            <input
                                type="checkbox"
                                name="followUpContact"
                                checked={feedback.followUpContact}
                                onChange={handleChange}
                                className="form-check-input"
                            />
                            <label className="form-check-label">I would like follow-up contact</label>
                        </div>
                    </div>
                </div>

                <button type="submit" className="btn btn-warning" disabled={isSubmitting}>
                    {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
                </button>
            </form>
        </div>
    );
};

export default FeedbackForm;
