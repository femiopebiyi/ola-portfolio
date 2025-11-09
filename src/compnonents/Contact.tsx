import { useState } from "react";
import "../styling/contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    timeline: "",
    projectDetails: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Add your form submission logic here
  };

  return (
    <div className="contact" id="contact">
      <div className="contact-content">
        <h1>Contact me</h1>
        <p className="contact-subtitle">
          Cultivating Connections: Reach Out And Connect With Me
        </p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              className="form-input"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>

          <div className="form-row">
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              className="form-input"
              required
            />
            <div className="select-wrapper">
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="form-select"
                required
              >
                <option value="" disabled>
                  Service Of Interest
                </option>
                <option value="website-design">Website Design</option>
                <option value="app-mobile">App Mobile Design</option>
                <option value="app-desktop">App Desktop Design</option>
                <option value="branding">Branding</option>
                <option value="video-editing">Video Editing</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <input
              type="text"
              name="timeline"
              placeholder="Timeline"
              value={formData.timeline}
              onChange={handleChange}
              className="form-input timeline-input"
              required
            />
            <textarea
              name="projectDetails"
              placeholder="Project Details..."
              value={formData.projectDetails}
              onChange={handleChange}
              className="form-textarea"
              rows={1}
              required
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="send-btn">
              Send
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
