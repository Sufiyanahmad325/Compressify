import { useState } from "react";
import Navbar from "../components/Navbar";
import axios from "axios";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [alert, setAlert] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      alert("Please fill in all fields.");
      setLoading(false);
      return;
    }

    const response = await axios.post(" https://compressor-7ltk.onrender.com/api/contact", formData, {
      headers: {
        "Content-Type": "application/json"
      }
    });

    console.log(response.data.success)

    if (response.data.success) {
      setAlert(true);
      setLoading(false);
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });
      setTimeout(() => {
        setAlert(false);
      }, 3000);
    } else {
      setLoading(false);
      alert("Failed to send message. Please try again.");
    }



  };

  return (
    <div className="relative">
      {loading && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-white/40">
          <div className="w-10 h-10 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
        </div>
      )}
      <Navbar />
      {
        alert && (
          <div className="w-full bg-green-500 text-white text-center py-2">
            Your message has been sent successfully!
          </div>
        )
      }
      <section className="min-h-screen bg-gray-50 py-5 px-4">
        <div className="max-w-3xl mx-auto">

          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold text-gray-900">
              Contact Us
            </h1>

            <p className="text-gray-600 mt-4">
              Have a question or suggestion? We'd love to hear from you.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sm:p-8">

            <form className="space-y-5" onSubmit={handleSubmit} >
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  required={true}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  required={true}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Enter your email"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  required={true}
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Enter subject"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required={true}
                  rows="5"
                  placeholder="Write your message..."
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-purple-500 resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg transition"
              >
                Send Message
              </button>
            </form>

          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
