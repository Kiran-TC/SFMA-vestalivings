import { Phone, Mail, MessageCircle, Instagram } from "lucide-react";

export default function ContactHub() {
  return (
    <section className="contact-hub" id="contact">
      <div className="contact-wrapper">

        <h2>Let’s Build Something Beautiful</h2>

        <p className="contact-sub">
          At <strong>Vesta Livings</strong>, we craft furniture that fits your life,
          your space, and your style. Whether you’re redesigning a home,
          setting up a new space, or looking for custom solutions —  
          our team is ready to help.
        </p>

        <p className="contact-sub">
          Reach out to us directly or request a personalized quote —  
          and let’s bring your vision to life.
        </p>

        <div className="contact-actions">
          <a href="tel:+917483853544">
            <Phone size={18} /> Call Us
          </a>

          <a href="mailto:vestalivings@gmail.com">
            <Mail size={18} /> Email Us
          </a>

          <a href="https://wa.me/917483853544" target="_blank">
            <MessageCircle size={18} /> WhatsApp
          </a>

          <a href="https://instagram.com/vestalivings" target="_blank">
            <Instagram size={18} /> Instagram
          </a>

          <a href="#contact" className="quote-btn">
            Get Quote
          </a>
        </div>

      </div>
    </section>
  );
}
