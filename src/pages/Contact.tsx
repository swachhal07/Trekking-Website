// Full Contact Component with Working FormSubmit Integration (No EmailJS Needed)

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail, Phone, MapPin, Clock, Send
} from 'lucide-react';

const Contact: React.FC = () => {
  const [formStep, setFormStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    trek: '',
    groupSize: '',
    preferredDate: '',
    message: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const nextStep = () => {
    if (formStep < 3) setFormStep(formStep + 1);
  };

  const prevStep = () => {
    if (formStep > 1) setFormStep(formStep - 1);
  };

  return (
    <div className="min-h-screen bg-off-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-dark-charcoal mb-4">
            Plan Your Adventure
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to explore Nepal's magnificent mountains? Get in touch with our expert team to plan your perfect trekking experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-dark-charcoal mb-6">Get in Touch</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-forest-green/10 p-3 rounded-lg mr-4">
                    <MapPin className="h-6 w-6 text-forest-green" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-dark-charcoal mb-1">Our Office</h3>
                    <p className="text-gray-600">3rd Street, Lakeside Rd, Pokhara</p>
                    <p className="text-gray-600">33700, Nepal</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-forest-green/10 p-3 rounded-lg mr-4">
                    <Phone className="h-6 w-6 text-forest-green" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-dark-charcoal mb-1">Phone</h3>
                    <p className="text-gray-600">+977 9866042466</p>
                    <p className="text-gray-600">+977 9748759519(WhatsApp)</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-forest-green/10 p-3 rounded-lg mr-4">
                    <Mail className="h-6 w-6 text-forest-green" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-dark-charcoal mb-1">Email</h3>
                    <p className="text-gray-600">encounterdestination@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-forest-green/10 p-3 rounded-lg mr-4">
                    <Clock className="h-6 w-6 text-forest-green" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-dark-charcoal mb-1">Office Hours</h3>
                    <p className="text-gray-600">Mon - Fri: 9:00 AM - 6:00 PM</p>
                    <p className="text-gray-600">Sat - Sun: 10:00 AM - 4:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-2xl shadow-lg p-8"
          >
            <h2 className="text-2xl font-bold text-dark-charcoal mb-4">Book Your Trek</h2>

            <form
            action="https://formsubmit.co/entdestination%40gmail.com"
              method="POST"
              className="space-y-6"
            >
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_next" value="https://yourdomain.com/thank-you" />

              {formStep === 1 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                  <input type="text" name="name" required placeholder="Full Name" value={formData.name} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none" />
                  <input type="email" name="email" required placeholder="Email Address" value={formData.email} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none" />
                  <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none" />
                </motion.div>
              )}

              {formStep === 2 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                  <select name="trek" value={formData.trek} onChange={handleInputChange} required className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none">
                    <option value="">Select a trek</option>
                    <option value="everest">Everest Base Camp</option>
                    <option value="annapurna">Annapurna Circuit</option>
                    <option value="langtang">Langtang Valley</option>
                    <option value="mardi">Mardi Himal</option>
                    <option value="manaslu">Manaslu Circuit</option>
                    <option value="custom">Custom Trek</option>
                  </select>
                  <select name="groupSize" value={formData.groupSize} onChange={handleInputChange} required className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none">
                    <option value="">Select group size</option>
                    <option value="1">Solo</option>
                    <option value="2">Couple</option>
                    <option value="3-5">3-5</option>
                    <option value="6-10">6-10</option>
                    <option value="10+">10+</option>
                  </select>
                  <input type="date" name="preferredDate" value={formData.preferredDate} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none" />
                </motion.div>
              )}

              {formStep === 3 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                  <textarea name="message" value={formData.message} onChange={handleInputChange} rows={4} placeholder="Message..." className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none" />
                </motion.div>
              )}

              <div className="flex justify-between">
                {formStep > 1 && <button type="button" onClick={prevStep} className="px-4 py-2 rounded-xl bg-gray-200">Previous</button>}
                {formStep < 3 ? (
                  <button type="button" onClick={nextStep} className="ml-auto px-4 py-2 rounded-xl bg-forest-green text-white">Next Step</button>
                ) : (
                  <button type="submit" className="ml-auto px-4 py-2 rounded-xl bg-forest-green text-white flex items-center">Send <Send className="ml-2 w-4 h-4" /></button>
                )}
              </div>
            </form>
          </motion.div>
        </div>

        {/* Google Map */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="mt-12">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-dark-charcoal mb-4">Find Us Here</h2>
              <p className="text-xl text-gray-600">Visit our office in the heart of Pokhara's Lakeside area</p>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3534.804175568109!2d83.9659228!3d28.2037529!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399595de28f52331%3A0x995dc6def639ed45!2sAcme%20Adventure%20Treks%20Pvt.Ltd!5e0!3m2!1sen!2snp!4v1718976798000!5m2!1sen!2snp"
                width="100%" height="400" style={{ border: 0 }} allowFullScreen loading="lazy"
                referrerPolicy="no-referrer-when-downgrade" title="Acme Adventure Treks Location"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
