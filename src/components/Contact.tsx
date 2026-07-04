import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Send, Github, Linkedin, Check, Copy, MessageSquare, Trash2, RefreshCw, MapPin } from "lucide-react";
import { ContactMessage } from "../types";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [localMessages, setLocalMessages] = useState<ContactMessage[]>([]);

  // Load local messages on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("tanu_portfolio_messages");
      if (stored) {
        setLocalMessages(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Could not read local messages", e);
    }
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("tanusonnad@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setIsSubmitting(true);
    setErrorMsg("");

    fetch("https://formsubmit.co/ajax/tanusonnad@gmail.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        name: name,
        email: email,
        _subject: subject.trim() || `New Portfolio Message from ${name}`,
        message: message,
      })
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to deliver message via contact server.");
        }
        return res.json();
      })
      .then(() => {
        const newMessage: ContactMessage = {
          id: Date.now().toString(),
          name,
          email,
          subject: subject.trim() || "No Subject",
          message,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };

        const updated = [newMessage, ...localMessages];
        setLocalMessages(updated);
        try {
          localStorage.setItem("tanu_portfolio_messages", JSON.stringify(updated));
        } catch (err) {
          console.error(err);
        }

        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
        setIsSubmitting(false);
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 5000);
      })
      .catch((err) => {
        console.error("Mail service error:", err);
        setErrorMsg("Form server delivery failed. Launching your email client fallback...");
        
        // Wait 1.5 seconds so user can see the status, then open mailto fallback
        setTimeout(() => {
          const mailtoUrl = `mailto:tanusonnad@gmail.com?subject=${encodeURIComponent(
            subject.trim() || `Portfolio Contact: ${name}`
          )}&body=${encodeURIComponent(
            `Sender Name: ${name}\nSender Email: ${email}\n\nMessage:\n${message}`
          )}`;
          window.location.href = mailtoUrl;
          
          // Also save locally as fallback
          const newMessage: ContactMessage = {
            id: Date.now().toString(),
            name,
            email,
            subject: subject.trim() || "No Subject",
            message,
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          };
          const updated = [newMessage, ...localMessages];
          setLocalMessages(updated);
          localStorage.setItem("tanu_portfolio_messages", JSON.stringify(updated));
          
          setName("");
          setEmail("");
          setSubject("");
          setMessage("");
          setIsSubmitting(false);
          setErrorMsg("");
          setSubmitted(true);
          setTimeout(() => setSubmitted(false), 5000);
        }, 1500);
      });
  };

  const handleDeleteMessage = (id: string) => {
    const filtered = localMessages.filter((msg) => msg.id !== id);
    setLocalMessages(filtered);
    try {
      localStorage.setItem("tanu_portfolio_messages", JSON.stringify(filtered));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#0A0A0A] border-b border-[rgba(229,229,229,0.15)] relative scroll-mt-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="border-b border-[rgba(229,229,229,0.1)] pb-4 mb-12 flex justify-between items-baseline">
          <h2 className="font-display text-3xl font-light text-white tracking-tight flex items-center gap-3">
            <span className="text-[#FF4D00] font-mono text-xs uppercase tracking-widest font-bold">[09]</span>
            Get In Touch
          </h2>
          <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D00]">The Connection</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#121212] p-6 sm:p-8 rounded-none border border-[rgba(229,229,229,0.1)] space-y-6 relative">
              <div className="absolute top-0 left-0 w-1.5 h-1.5 bg-[#FF4D00]" />
              <h3 className="font-display text-lg font-bold text-white tracking-tight">
                Contact Information
              </h3>
              
              <p className="font-sans text-stone-400 text-xs leading-relaxed">
                I am currently open to internship opportunities, full-stack website development projects, and exciting collaborative research endeavors.
              </p>

              {/* Email Copier */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-stone-500 uppercase tracking-wider block font-bold">Email Address</span>
                <div className="flex items-center justify-between p-3 bg-[#1A1A1A] border border-[rgba(229,229,229,0.08)] rounded-none">
                  <div className="flex items-center gap-2.5 text-stone-300 font-mono text-xs sm:text-sm">
                    <Mail className="w-4 h-4 text-[#FF4D00]" />
                    tanusonnad@gmail.com
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="p-1.5 bg-[#121212] border border-[rgba(229,229,229,0.1)] rounded-none hover:border-[#FF4D00] hover:text-white transition-all text-stone-500 shadow-sm"
                    title="Copy Email Address"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Social Channels */}
              <div className="space-y-3 pt-2">
                <span className="text-[10px] font-mono text-stone-500 uppercase tracking-wider block font-bold">Professional Profiles</span>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href="https://github.com/tanusonnad"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-2.5 bg-[#1A1A1A] border border-[rgba(229,229,229,0.08)] hover:border-[#FF4D00] rounded-none font-sans text-xs font-semibold text-stone-300 hover:text-white transition-all shadow-sm"
                  >
                    <Github className="w-4 h-4 text-[#FF4D00]" />
                    GitHub
                  </a>
                  <a
                    href="https://linkedin.com/in/tanusonnad"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-2.5 bg-[#1A1A1A] border border-[rgba(229,229,229,0.08)] hover:border-[#FF4D00] rounded-none font-sans text-xs font-semibold text-stone-300 hover:text-white transition-all shadow-sm"
                  >
                    <Linkedin className="w-4 h-4 text-[#FF4D00]" />
                    LinkedIn
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-stone-500 uppercase tracking-wider block font-bold">Location</span>
                <div className="flex items-center gap-2.5 p-3 bg-[#1A1A1A] border border-[rgba(229,229,229,0.08)] rounded-none text-stone-300 font-mono text-xs sm:text-sm">
                  <MapPin className="w-4 h-4 text-[#FF4D00]" />
                  Dharwad, Karnataka, India
                </div>
              </div>
            </div>

            {/* Local Inbox Simulator */}
            <AnimatePresence>
              {localMessages.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-[#121212] p-6 rounded-none border border-[rgba(229,229,229,0.1)] space-y-4"
                >
                  <div className="flex items-center justify-between border-b border-[rgba(229,229,229,0.1)] pb-3">
                    <h4 className="font-display text-xs font-bold text-white uppercase tracking-widest flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-[#FF4D00]" />
                      Submitted Messages ({localMessages.length})
                    </h4>
                    <span className="text-[9px] font-mono bg-[#1A1A1A] border border-[rgba(229,229,229,0.08)] text-[#FF4D00] px-2 py-0.5 rounded-none uppercase tracking-widest">
                      Local Sandbox
                    </span>
                  </div>

                  <div className="max-h-52 overflow-y-auto space-y-3 pr-1">
                    {localMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className="bg-[#1A1A1A] border border-[rgba(229,229,229,0.08)] p-3.5 rounded-none space-y-1 relative group"
                      >
                        <button
                          onClick={() => handleDeleteMessage(msg.id)}
                          className="absolute top-3 right-3 text-stone-500 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100 p-0.5"
                          title="Delete Message"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        <div className="flex justify-between items-start pr-5">
                          <span className="font-display text-xs font-bold text-white line-clamp-1">
                            {msg.subject}
                          </span>
                          <span className="font-mono text-[9px] text-stone-500 flex-shrink-0">
                            {msg.timestamp}
                          </span>
                        </div>
                        <div className="text-[9px] text-stone-400 font-mono">
                          From: {msg.name} ({msg.email})
                        </div>
                        <p className="font-sans text-xs text-stone-300 leading-relaxed pt-1.5 whitespace-pre-wrap">
                          {msg.message}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7 bg-[#121212] p-6 sm:p-8 rounded-none border border-[rgba(229,229,229,0.1)] relative">
            <div className="absolute top-0 right-0 w-1.5 h-1.5 bg-[#FF4D00]" />
            <form onSubmit={handleSubmit} className="space-y-5">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-stone-500 font-bold uppercase tracking-widest">Your Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full px-4 py-2.5 bg-[#1A1A1A] border border-[rgba(229,229,229,0.1)] rounded-none text-white font-sans text-xs focus:outline-none focus:ring-1 focus:ring-[#FF4D00] focus:border-[#FF4D00] placeholder-stone-600 transition-all shadow-inner"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-stone-500 font-bold uppercase tracking-widest">Your Email</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jane@example.com"
                    className="w-full px-4 py-2.5 bg-[#1A1A1A] border border-[rgba(229,229,229,0.1)] rounded-none text-white font-sans text-xs focus:outline-none focus:ring-1 focus:ring-[#FF4D00] focus:border-[#FF4D00] placeholder-stone-600 transition-all shadow-inner"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-stone-500 font-bold uppercase tracking-widest">Subject</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship opportunity / Dynamic collaboration / Web design help"
                  className="w-full px-4 py-2.5 bg-[#1A1A1A] border border-[rgba(229,229,229,0.1)] rounded-none text-white font-sans text-xs focus:outline-none focus:ring-1 focus:ring-[#FF4D00] focus:border-[#FF4D00] placeholder-stone-600 transition-all shadow-inner"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-stone-500 font-bold uppercase tracking-widest">Message</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hey Tanusha, I loved your portfolio and your interactive simulators! Let's schedule a brief call next week..."
                  className="w-full px-4 py-3 bg-[#1A1A1A] border border-[rgba(229,229,229,0.1)] rounded-none text-white font-sans text-xs focus:outline-none focus:ring-1 focus:ring-[#FF4D00] focus:border-[#FF4D00] placeholder-stone-600 transition-all resize-none shadow-inner"
                />
              </div>

              {/* Status and Action Buttons */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-2">
                <div className="h-auto py-1">
                  <AnimatePresence mode="wait">
                    {submitted && (
                      <motion.div
                        key="success-msg"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        className="text-emerald-400 font-sans text-xs font-semibold flex items-center gap-1.5"
                      >
                        <Check className="w-4 h-4 text-emerald-400 border border-emerald-900/40 rounded-full p-0.5" />
                        Message sent to Tanusha's email!
                      </motion.div>
                    )}
                    {errorMsg && (
                      <motion.div
                        key="error-msg"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        className="text-amber-400 font-sans text-xs font-semibold flex items-center gap-1.5"
                      >
                        <span className="w-4 h-4 text-amber-400 border border-amber-900/40 rounded-full flex items-center justify-center text-[10px] font-bold">!</span>
                        {errorMsg}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || !name.trim() || !email.trim() || !message.trim()}
                  className="w-full sm:w-auto px-6 py-3 bg-[#FF4D00] hover:bg-[#E04000] text-white rounded-none text-xs font-mono font-bold uppercase tracking-widest disabled:opacity-50 transition-colors shadow-md flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      Submit Message
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
