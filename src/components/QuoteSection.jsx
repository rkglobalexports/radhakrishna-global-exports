import { useState } from "react";
import emailjs from "@emailjs/browser";
import FadeInSection from "./FadeInSection";

function QuoteSection() {
  const [formData, setFormData] = useState({
    company: "",
    user_name: "",
    user_email: "",
    country: "",
    quantity: "",
    product: "Green Coconut",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const sendEmail = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      await emailjs.send(
        "service_54piviy",
        "template_0wzowiq",
        formData,
        "IUupbgPuq6Fp66JRn"
      );

      alert("✅ Quote Request Sent Successfully!");

      setFormData({
        company: "",
        user_name: "",
        user_email: "",
        country: "",
        quantity: "",
        product: "Green Coconut",
        message: "",
      });
    } catch (error) {
      console.error(error);
      alert("❌ Failed to send request. Please try again.");
    }

    setLoading(false);
  };

  return (
    <section id="quote" className="pt-32 pb-24 bg-green-700 text-white">
      <FadeInSection>
        <div className="max-w-6xl mx-auto px-6">

          <div className="text-center mb-12">
            <p className="uppercase tracking-widest text-green-200 font-semibold">
              Request a Quote
            </p>

            <h2 className="text-5xl font-bold mt-4">
              Let's Start Doing Business
            </h2>

            <p className="mt-5 text-green-100">
              Tell us your requirements and we'll get back to you with a customized quotation.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10">

            {/* Contact Information */}

            <div className="bg-white text-gray-800 rounded-3xl p-10 shadow-2xl border border-green-100">

              <h3 className="text-3xl font-bold text-green-700 mb-8">
                Contact Information
              </h3>

              <div className="space-y-6">

                <div>
                  <h4 className="font-bold text-lg">📞 Phone & WhatsApp</h4>
                  <a
                    href="tel:+919391246759"
                    className="text-green-700 hover:underline"
                  >
                    +91 9391246759
                  </a>
                </div>

                <div>
                  <h4 className="font-bold text-lg">📧 Email</h4>
                  <a
                    href="mailto:mvishvasai0107@gmail.com"
                    className="text-green-700 hover:underline"
                  >
                    mvishvasai0107@gmail.com
                  </a>
                </div>

                <div>
                  <h4 className="font-bold text-lg">📍 Address</h4>
                  <p>
                    8-97/A, Jaya Ram Nagar<br />
                    Quthbullapur<br />
                    Hyderabad, Telangana - 500055<br />
                    India
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-lg">🕒 Business Hours</h4>
                  <p>Monday – Saturday</p>
                  <p>9:00 AM – 9:00 PM</p>
                </div>

                <div>
                  <h4 className="font-bold text-lg">📸 Instagram</h4>
                  <a
                    href="https://www.instagram.com/rk_world_export?igsh=ejVubWJjbGNxYmJ1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-700 hover:underline"
                  >
                    @rk_world_export
                  </a>
                </div>

              </div>

            </div>

            {/* Quote Form */}

            <form
              onSubmit={sendEmail}
              className="grid gap-6 bg-white rounded-3xl p-10 shadow-2xl"
            >

              <input
                type="text"
                name="company"
                placeholder="Company Name"
                value={formData.company}
                onChange={handleChange}
                required
                className="w-full p-4 rounded-xl border border-gray-300 bg-gray-50 text-gray-900 focus:border-green-600 focus:ring-4 focus:ring-green-200 outline-none transition-all duration-300"
              />

              <input
                type="text"
                name="user_name"
                placeholder="Contact Person"
                value={formData.user_name}
                onChange={handleChange}
                required
                className="w-full p-4 rounded-xl border border-gray-300 bg-gray-50 text-gray-900 focus:border-green-600 focus:ring-4 focus:ring-green-200 outline-none transition-all duration-300"
              />

              <input
                type="email"
                name="user_email"
                placeholder="Email Address"
                value={formData.user_email}
                onChange={handleChange}
                required
                className="w-full p-4 rounded-xl border border-gray-300 bg-gray-50 text-gray-900 focus:border-green-600 focus:ring-4 focus:ring-green-200 outline-none transition-all duration-300"
              />

              <input
                type="text"
                name="country"
                placeholder="Country"
                value={formData.country}
                onChange={handleChange}
                required
                className="w-full p-4 rounded-xl border border-gray-300 bg-gray-50 text-gray-900 focus:border-green-600 focus:ring-4 focus:ring-green-200 outline-none transition-all duration-300"
              />

              <input
                type="number"
                name="quantity"
                placeholder="Required Quantity (Bags)"
                value={formData.quantity}
                onChange={handleChange}
                required
                className="w-full p-4 rounded-xl border border-gray-300 bg-gray-50 text-gray-900 focus:border-green-600 focus:ring-4 focus:ring-green-200 outline-none transition-all duration-300"
              />

              <select
                name="product"
                value={formData.product}
                onChange={handleChange}
                className="w-full p-4 rounded-xl border border-gray-300 bg-gray-50 text-gray-900 focus:border-green-600 focus:ring-4 focus:ring-green-200 outline-none transition-all duration-300"
              >
                <option>Green Coconut</option>
              </select>

              <textarea
                rows="5"
                name="message"
                placeholder="Additional Requirements"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full p-4 rounded-xl border border-gray-300 bg-gray-50 text-gray-900 focus:border-green-600 focus:ring-4 focus:ring-green-200 outline-none transition-all duration-300 resize-none"
              />

              <button
                type="submit"
                disabled={loading}
                className="bg-gradient-to-r from-green-600 to-green-800 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 disabled:opacity-70"
              >
                {loading ? "Sending..." : "Submit Quote Request"}
              </button>

            </form>

          </div>

        </div>
      </FadeInSection>
    </section>
  );
}

export default QuoteSection;