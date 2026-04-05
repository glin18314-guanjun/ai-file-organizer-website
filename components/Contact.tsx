'use client';

import { Mail } from 'lucide-react';
import { useState } from 'react';

interface ContactProps {
  t: any;
  config: any;
}

export default function Contact({ t, config }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-slate-800">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16">{t.nav.contact}</h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <div className="flex items-center gap-4 mb-8">
              <Mail className="w-6 h-6 text-blue-600" />
              <div>
                <p className="font-semibold">Email</p>
                <p className="text-gray-600 dark:text-gray-400">{t.contact.email}</p>
              </div>
            </div>
            <div className="space-y-4">
              <p className="font-semibold">社群媒體</p>
              <div className="flex gap-4">
                {['Twitter', 'Facebook', 'Instagram'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="text-gray-600 dark:text-gray-400 hover:text-blue-600"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder={t.contact.name}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className={`w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600`}
            />
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={`w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600`}
            />
            <textarea
              placeholder={t.contact.message}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              rows={4}
              className={`w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600`}
            />
            <button
              type="submit"
              className={`${config.accent} text-white w-full py-3 rounded-lg font-semibold transition-all hover:shadow-lg`}
            >
              {t.contact.submit}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
