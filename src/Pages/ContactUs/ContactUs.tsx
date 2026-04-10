import React, { useState } from "react";
import axios from "axios";

const ContactUs = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const validateForm = () => {
    if (!form.name.trim()) return "Name is required";
    if (!form.email.trim()) return "Email is required";
    if (!/\S+@\S+\.\S+/.test(form.email)) return "Invalid email";
    if (!form.phone.trim()) return "Phone is required";
    return "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const res = await axios.post(
        "/api/contact",
        {
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      setSuccess("Message sent successfully 🚀");
      setForm({ name: "", email: "", phone: "" });

      console.log(res.data);
    } catch (err: any) {
      console.log(err);

      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError("Something went wrong ❌");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-12 md:py-16 bg-gray-50">
      <h2 className="text-center text-4xl md:text-6xl font-bold mb-10 text-[#6D91EE]">
        Contact Us
      </h2>

      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 md:p-8 rounded-2xl shadow-md space-y-4"
        >
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Name"
            className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="text"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Phone"
            className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#6D91EE] hover:bg-blue-600 text-white font-semibold py-3 rounded-xl transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Sending..." : "Send"}
          </button>

          {success && (
            <p className="text-green-600 text-sm text-center">{success}</p>
          )}

          {error && (
            <p className="text-red-600 text-sm text-center">{error}</p>
          )}
        </form>

        {/* INFO */}
        <div className="flex flex-col justify-center space-y-6 text-center md:text-left">
          <div>
            <h3 className="text-lg font-semibold text-[#6D91EE]">Email</h3>
            <p>upskilling.eg1@gmail.com</p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-[#6D91EE]">Phone</h3>
            <p>+20 115 493 2137</p>
          </div>

          <p className="text-sm text-gray-500 max-w-md">
            Feel free to contact us anytime. We usually respond within 24 hours.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;