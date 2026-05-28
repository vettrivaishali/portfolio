/*
  Contact.jsx — Controlled form + contact info
  Concepts: useState (form + submitted), controlled inputs, object state, spread operator
*/
import React, { useState } from 'react';
import { personal } from '../data';
import './Contact.css';

const INIT = { name: '', email: '', subject: '', message: '' };

function Contact() {
  const [form, setForm]           = useState(INIT);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log('Submitted:', form);
    setSubmitted(true);
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="divider" />
      <div className="container" style={{ paddingTop: '100px' }}>

        <div className="contact-layout">

          {/* LEFT — INFO */}
          <div className="contact-info">
            <div className="section-eyebrow">
              <span className="eyebrow-line" />
              <span className="eyebrow-text">Contact</span>
            </div>
            <h2 className="section-heading" style={{ marginBottom: 24 }}>
              Let's build<br /><em>something together</em>
            </h2>
            <p className="contact-intro">
              I'm actively looking for entry-level Software Developer roles. Whether you
              have an opportunity or just want to connect — I'd love to hear from you.
            </p>

            <div className="contact-methods">
              <ContactMethod label="Email" value={personal.email}  href={`mailto:${personal.email}`} />
              <ContactMethod label="Phone" value={personal.phone}  href={`tel:${personal.phone}`} />
              <ContactMethod label="GitHub" value="@VETTRIVAISHALI" href={personal.github} external />
            </div>
          </div>

          {/* RIGHT — FORM */}
          <div>
            {submitted ? (
              <div className="card success-state">
                <div className="success-icon">✓</div>
                <h3>Thank you!</h3>
                <p>Your message has been received. I'll be in touch soon.</p>
                <button
                  className="btn btn-outline"
                  onClick={() => { setSubmitted(false); setForm(INIT); }}
                >
                  Send another
                </button>
              </div>
            ) : (
              <form className="contact-form card" onSubmit={handleSubmit}>
                <div className="form-row">
                  <Field id="name"    name="name"    label="Name"    type="text"  placeholder="Your full name"   value={form.name}    onChange={handleChange} />
                  <Field id="email"   name="email"   label="Email"   type="email" placeholder="your@email.com"   value={form.email}   onChange={handleChange} />
                </div>
                <Field id="subject" name="subject" label="Subject" type="text"  placeholder="Role / opportunity" value={form.subject} onChange={handleChange} />
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message" name="message"
                    placeholder="Tell me about the opportunity..."
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary">
                  Send Message →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* Reusable field component */
function Field({ id, name, label, type, placeholder, value, onChange }) {
  return (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>
      <input
        id={id} name={name} type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required
      />
    </div>
  );
}

/* Contact method row */
function ContactMethod({ label, value, href, external }) {
  return (
    <a
      href={href}
      className="contact-method"
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      <span className="method-label">{label}</span>
      <span className="method-value">{value}</span>
    </a>
  );
}

export default Contact;
