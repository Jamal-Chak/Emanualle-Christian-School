"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, MessageSquare, Send } from "lucide-react";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        childAge: "",
        message: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate form submission
        alert("Thank you for your inquiry! We will get back to you soon.");
        setFormData({ name: "", email: "", phone: "", childAge: "", message: "" });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    return (
        <div className="pb-20">
            {/* Header Section */}
            <section className="bg-primary py-16 md:py-24 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Contact & Enrollment</h1>
                    <p className="text-xl text-blue-100 max-w-3xl mx-auto">
                        Have questions or ready to enroll? We're here to help. Reach out to us via the form below or visit our campus.
                    </p>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid lg:grid-cols-2 gap-16">
                    {/* Contact Form */}
                    <div className="bg-white rounded-3xl p-8 md:p-12 shadow-lg border border-slate-100">
                        <h2 className="text-2xl font-bold mb-8 flex items-center">
                            <MessageSquare className="mr-3 text-primary" /> Send us a Message
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Your Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                        placeholder="john@example.com"
                                    />
                                </div>
                            </div>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                        placeholder="+27..."
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Child's Age / Program</label>
                                    <select
                                        name="childAge"
                                        value={formData.childAge}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                    >
                                        <option value="">Select Age Group</option>
                                        <option value="babies">Babies (0-2 Years)</option>
                                        <option value="toddlers">Toddlers (3-4 Years)</option>
                                        <option value="preschool">Preschool (5-6 Years)</option>
                                        <option value="aftercare">After Care</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Your Message</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={4}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                    placeholder="Tell us about your child or any questions you have..."
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-md flex items-center justify-center"
                            >
                                Send Inquiry <Send className="ml-2 h-5 w-5" />
                            </button>
                        </form>
                    </div>

                    {/* Contact Info & Map */}
                    <div className="space-y-12">
                        <div>
                            <h2 className="text-2xl font-bold mb-8">Contact Information</h2>
                            <ul className="space-y-6">
                                <li className="flex items-start">
                                    <div className="bg-secondary/20 p-3 rounded-full mr-4">
                                        <MapPin className="h-6 w-6 text-secondary-700" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-800">Our Address</p>
                                        <p className="text-slate-600">41 Corner Russell & Hupper Street, Benoni, South Africa</p>
                                    </div>
                                </li>
                                <li className="flex items-start">
                                    <div className="bg-secondary/20 p-3 rounded-full mr-4">
                                        <Phone className="h-6 w-6 text-secondary-700" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-800">Phone</p>
                                        <a href="tel:+27123456789" className="text-slate-600 hover:text-primary transition-colors">+27 12 345 6789</a>
                                    </div>
                                </li>
                                <li className="flex items-start">
                                    <div className="bg-secondary/20 p-3 rounded-full mr-4">
                                        <Mail className="h-6 w-6 text-secondary-700" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-800">Email</p>
                                        <a href="mailto:info@emmanuelschool.co.za" className="text-slate-600 hover:text-primary transition-colors">info@emmanuelschool.co.za</a>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold mb-8">Find Us on the Map</h2>
                            <div className="w-full h-80 bg-slate-100 rounded-3xl overflow-hidden border border-slate-100">
                                {/* Embed Map Placeholder */}
                                <iframe
                                    title="School Location"
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3581.5471448!2d28.312!3d-26.188!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDExJzE3LjUiUyAyOMKwMTgnNDMuMiJF!5e0!3m2!1sen!2sza!4v1"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen
                                    loading="lazy"
                                ></iframe>
                            </div>
                        </div>

                        <div className="bg-green-50 border border-green-100 rounded-2xl p-6 flex items-center justify-between">
                            <div>
                                <p className="font-bold text-green-800">Quick WhatsApp Inquiry</p>
                                <p className="text-sm text-green-700">Chat directly with our administrative team.</p>
                            </div>
                            <a
                                href="https://wa.me/27123456789"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-green-500 text-white px-6 py-2 rounded-full font-bold hover:bg-green-600 transition-all text-sm"
                            >
                                Chat Now
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
