import React, { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};

    if (!formData.name.trim())
      newErrors.name = "Name is required.";

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email.";
    }

    if (!formData.message.trim())
      newErrors.message = "Message is required.";

    return newErrors;
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    setErrors((prev) => ({
      ...prev,
      [e.target.name]: "",
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    alert("Thank you! Your message has been submitted.");

    setFormData({
      name: "",
      email: "",
      company: "",
      message: "",
    });

    setErrors({});
  };

  return (
    <section
      id="contact"
      className="bg-gray-950 py-24 px-6"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start">

        <div>

          <p className="uppercase tracking-[0.35em] text-cyan-400 text-sm font-semibold">
            Contact Us
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white">
            Let's Build Something
            <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 bg-clip-text text-transparent">
              {" "}
              Amazing
            </span>
          </h2>

          <p className="mt-6 text-gray-400 leading-8 text-lg">
            Tell us about your project and we'll get back to you
            within 24 hours.
          </p>

          <div className="mt-10 space-y-6">

            <div className="flex items-center gap-4">
              <Mail className="text-cyan-400" />
              <span className="text-gray-300">
                hello@northpeakdigital.com
              </span>
            </div>

            <div className="flex items-center gap-4">
              <Phone className="text-cyan-400" />
              <span className="text-gray-300">
                +1 (555) 123-4567
              </span>
            </div>

            <div className="flex items-center gap-4">
              <MapPin className="text-cyan-400" />
              <span className="text-gray-300">
                New York, USA
              </span>
            </div>

          </div>

        </div>



        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-gray-700 bg-gray-900/60 backdrop-blur-xl p-8 space-y-6 shadow-xl shadow-cyan-500/10"
        >

          <div>

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-700 bg-gray-950 px-5 py-4 text-white placeholder-gray-500 outline-none focus:border-cyan-400"
            />

            {errors.name && (
              <p className="mt-2 text-sm text-red-400">
                {errors.name}
              </p>
            )}

          </div>

          <div>

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-700 bg-gray-950 px-5 py-4 text-white placeholder-gray-500 outline-none focus:border-cyan-400"
            />

            {errors.email && (
              <p className="mt-2 text-sm text-red-400">
                {errors.email}
              </p>
            )}

          </div>

          <div>

            <input
              type="text"
              name="company"
              placeholder="Company (Optional)"
              value={formData.company}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-700 bg-gray-950 px-5 py-4 text-white placeholder-gray-500 outline-none focus:border-cyan-400"
            />

          </div>

          <div>

            <textarea
              rows="6"
              name="message"
              placeholder="Tell us about your project..."
              value={formData.message}
              onChange={handleChange}
              className="w-full resize-none rounded-xl border border-gray-700 bg-gray-950 px-5 py-4 text-white placeholder-gray-500 outline-none focus:border-cyan-400"
            />

            {errors.message && (
              <p className="mt-2 text-sm text-red-400">
                {errors.message}
              </p>
            )}

          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 py-4 font-bold text-gray-950 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-cyan-500/30"
          >
            Send Message
          </button>

        </form>

      </div>
    </section>
  );
};

export default Contact;