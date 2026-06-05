import { useState } from "react";
import SectionTitle from "../ui/SectionTitle";
import Toast from "../ui/Toast";
import { sendMessage } from "../../services/messageService";
import { validateMessage } from "../../utils/validators";
import { HiMail, HiLocationMarker } from "react-icons/hi";
import { FiGithub, FiLinkedin } from "react-icons/fi";

export default function Contact() {
  const [form, setForm]       = useState({ name: "", email: "", message: "" });
  const [errors, setErrors]   = useState({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast]     = useState(null);

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const errs = validateMessage(form);
    if (Object.keys(errs).length) return setErrors(errs);
    setErrors({});
    setLoading(true);
    try {
      await sendMessage(form);
      setToast({ message: "Message sent! I will get back to you soon.", type: "success" });
      setForm({ name: "", email: "", message: "" });
    } catch {
      setToast({ message: "Something went wrong. Please try again.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (field) =>
    `w-full px-4 py-3 rounded-xl font-body text-sm bg-white dark:bg-ink-800 border transition-colors outline-none
     text-ink-800 dark:text-ink-100 placeholder:text-ink-300 dark:placeholder:text-ink-600
     ${errors[field] ? "border-red-400 focus:border-red-400" : "border-ink-200 dark:border-ink-700 focus:border-accent"}`;

  return (
    <section id="contact" className="py-24 max-w-6xl mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-16">
        <div>
          <SectionTitle label="Contact" title="Let us work together." subtitle="Have a project in mind or just want to say hello? My inbox is always open." />
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                <HiMail className="text-accent" size={18} />
              </div>
              <div>
                <p className="font-body text-xs text-ink-400 dark:text-ink-500 mb-0.5">Email</p>
                <a href="mailto:hello@example.com" className="font-body text-sm text-ink-700 dark:text-ink-200 hover:text-accent transition-colors">
                  hello@example.com
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                <HiLocationMarker className="text-accent" size={18} />
              </div>
              <div>
                <p className="font-body text-xs text-ink-400 dark:text-ink-500 mb-0.5">Location</p>
                <span className="font-body text-sm text-ink-700 dark:text-ink-200">Kigali, Rwanda</span>
              </div>
            </div>
            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: FiGithub,   href: "https://github.com",  label: "GitHub" },
                { icon: FiLinkedin, href: "https://linkedin.com", label: "LinkedIn" },
              ].map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                  className="w-10 h-10 rounded-full border border-ink-200 dark:border-ink-700 flex items-center justify-center text-ink-500 dark:text-ink-400 hover:border-accent hover:text-accent transition-colors">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <form onSubmit={submit} className="flex flex-col gap-4">
          <div>
            <input name="name" value={form.name} onChange={handle} placeholder="Your name" className={inputClass("name")} />
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
          </div>
          <div>
            <input name="email" value={form.email} onChange={handle} placeholder="Your email" className={inputClass("email")} />
            {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
          </div>
          <div>
            <textarea name="message" value={form.message} onChange={handle} placeholder="Your message" rows={5} className={inputClass("message")} />
            {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
          </div>
          <button type="submit" disabled={loading}
            className="w-full py-3 bg-accent text-white font-medium rounded-full hover:bg-accent-dark transition-colors disabled:opacity-60 disabled:cursor-not-allowed">
            {loading ? "Sending..." : "Send message"}
          </button>
        </form>
      </div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </section>
  );
}
