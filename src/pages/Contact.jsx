import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { sendMessage } from "../services/messageService";
import { validateMessage } from "../utils/validators";
import { HiClipboardCopy, HiCheck, HiPhone, HiMail, HiLocationMarker } from "react-icons/hi";
import Toast from "../components/ui/Toast";
import Spinner from "../components/ui/Spinner";

export default function Contact() {
  const [form, setForm]       = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors]   = useState({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast]     = useState(null);
  const [copied, setCopied]   = useState(false);

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const copyEmail = () => {
    navigator.clipboard.writeText("abraham@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validateMessage(form);
    if (Object.keys(errs).length) return setErrors(errs);
    setErrors({});
    setLoading(true);
    try {
      await sendMessage(form);
      setToast({ message: "Message sent! I will get back to you soon.", type: "success" });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setToast({ message: "Something went wrong. Please try again.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (field) =>
    `w-full px-4 py-3 bg-white dark:bg-gray-700 border text-sm text-gray-800 dark:text-gray-100
     placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none transition-colors rounded
     ${errors[field]
       ? "border-red-400 focus:border-red-400"
       : "border-gray-200 dark:border-gray-600 focus:border-primary dark:focus:border-primary"}`;

  return (
    <div className="page-enter">
      <Helmet>
        <title>Contact — Hagenimana Abraham</title>
        <meta name="description" content="Get in touch with Hagenimana Abraham." />
      </Helmet>

      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Contact</h1>

      <div className="mb-8">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
          Have a Project or Opportunity? Let us Connect
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          I am always interested in working on meaningful projects and gaining
          real-world experience in IT and web development.
        </p>
      </div>

      <div className="mb-8 space-y-3">
        <div className="flex items-center gap-2 text-sm">
          <HiMail className="text-primary shrink-0" size={16} />
          <span className="text-gray-700 dark:text-gray-300 font-medium">Email:</span>
          <a href="mailto:abraham@gmail.com" className="text-primary hover:underline">abraham@gmail.com</a>
          <button onClick={copyEmail} className="text-gray-400 hover:text-primary transition-colors" title="Copy email">
            {copied ? <HiCheck size={14} className="text-green-500" /> : <HiClipboardCopy size={14} />}
          </button>
          {copied && <span className="text-xs text-green-500">Copied!</span>}
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <HiPhone className="text-primary shrink-0" size={16} />
          <span className="text-gray-700 dark:text-gray-300 font-medium">Phone:</span>
          +250 788 100 222
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <HiLocationMarker className="text-primary shrink-0" size={16} />
          <span className="text-gray-700 dark:text-gray-300 font-medium">Location:</span>
          Kigali, Rwanda
        </div>
      </div>

      <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Send me a message</h3>

      <form onSubmit={submit} className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <input name="name" value={form.name} onChange={handle}
              placeholder="Your name" className={inputClass("name")} />
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
          </div>
          <div>
            <input name="email" value={form.email} onChange={handle}
              placeholder="Your email" className={inputClass("email")} />
            {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
          </div>
        </div>
        <input name="subject" value={form.subject} onChange={handle}
          placeholder="Subject" className={inputClass("subject")} />
        <div>
          <textarea name="message" value={form.message} onChange={handle}
            placeholder="Your message" rows={5}
            className={`${inputClass("message")} resize-none`} />
          {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
        </div>
        <button type="submit" disabled={loading}
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-white text-sm font-semibold rounded hover:bg-red-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed">
          {loading ? <><Spinner size="sm" /> Sending...</> : "Send Message"}
        </button>
      </form>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
