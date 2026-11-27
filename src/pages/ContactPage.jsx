import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [messageText, setMessageText] = useState('');
  const [status, setStatus] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    const contacts = JSON.parse(localStorage.getItem('contactMessages') || '[]');
    contacts.push({
      id: Date.now(),
      name,
      email,
      subject,
      message: messageText,
      date: new Date().toISOString(),
    });
    localStorage.setItem('contactMessages', JSON.stringify(contacts));

    setStatus("Message sent successfully! We'll get back to you soon.");
    setName('');
    setEmail('');
    setSubject('');
    setMessageText('');

    setTimeout(() => setStatus(null), 5000);
  }

  const inputClass = 'w-full rounded-xl glass-input px-3.5 py-2.5 text-sm';

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="py-8 grid gap-8 lg:grid-cols-5"
    >
      <div className="lg:col-span-2 space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-stone-900">Get in Touch</h1>
          <p className="text-sm text-stone-600 mt-2">
            Have questions about the platform or curriculum? Reach out to our team.
          </p>
        </div>

        <div className="space-y-4">
          {[
            { icon: Mail, label: 'Email', value: 'info@webdevacademy.com' },
            { icon: Phone, label: 'Phone', value: '+880 123456789' },
            { icon: MapPin, label: 'Address', value: "Cox's Bazar, Bangladesh" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-4 rounded-2xl glass-panel p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-stone-500">{item.label}</p>
                  <p className="text-sm font-semibold text-stone-900">{item.value}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="lg:col-span-3 rounded-2xl glass-panel p-6 sm:p-8 space-y-4"
      >
        <h2 className="text-xl font-bold text-stone-900">Send us a Message</h2>
        {status && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/80 px-4 py-3 text-sm text-emerald-700">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{status}</span>
          </div>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contactName" className="block text-xs font-medium text-stone-600 mb-1.5">
              Name
            </label>
            <input
              id="contactName"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Your name"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="contactEmail" className="block text-xs font-medium text-stone-600 mb-1.5">
              Email
            </label>
            <input
              id="contactEmail"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Your email"
              className={inputClass}
            />
          </div>
        </div>
        <div>
          <label htmlFor="contactSubject" className="block text-xs font-medium text-stone-600 mb-1.5">
            Subject
          </label>
          <input
            id="contactSubject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
            placeholder="Message subject"
            className={inputClass}
          />
        </div>
        <div>
          <label
            htmlFor="contactMessageText"
            className="block text-xs font-medium text-stone-600 mb-1.5"
          >
            Message
          </label>
          <textarea
            id="contactMessageText"
            rows={4}
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            required
            placeholder="Your message"
            className={inputClass}
          />
        </div>
        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors cursor-pointer"
        >
          <Send className="h-4 w-4" />
          Send Message
        </button>
      </form>
    </motion.div>
  );
}
