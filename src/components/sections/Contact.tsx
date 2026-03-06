import React, { useState } from "react";
import {
  Mail,
  Linkedin,
  Github,
  Send,
  Copy,
  Check,
  Loader2,
} from "lucide-react";
import emailjs from "@emailjs/browser";
import { useScrollReveal } from "../../hooks/useScrollReveal";

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isCopied, setIsCopied] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const { ref, isVisible } = useScrollReveal();

  // EmailJS Configuration - REPLACE WITH YOUR ACTUAL KEYS
  const SERVICE_ID = "service_qgz8a4v";
  const TEMPLATE_ID = "template_9qt0dte";
  const PUBLIC_KEY = "5qKISofmzk1_ZL2KB";

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("piyushsingh30503@gmail.com");
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending) return;

    setIsSending(true);
    setSubmitStatus("idle");

    try {
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email, // Used for "From Email"
        email: formData.email, // Used for "Reply To"
        message: formData.message,
        to_email: "piyushsingh30503@gmail.com",
      };

      // NOTE: This will fail until you provide valid keys above
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);

      setSubmitStatus("success");
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setSubmitStatus("idle"), 5000);
    } catch (error) {
      console.error("Failed to send email:", error);
      setSubmitStatus("error");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 bg-base-200 overflow-hidden"
      ref={ref}
    >
      <div
        className={`container mx-auto px-4 max-w-4xl transition-all duration-1000 transform ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
        }`}
      >
        <div className="card bg-base-100 shadow-xl overflow-hidden">
          <div className="flex flex-col md:flex-row">
            <div className="p-10 md:w-1/2 bg-accent text-accent-content flex flex-col justify-between">
              <div>
                <h2 className="text-3xl text-primary font-bold mb-6">
                  Let's Chat
                </h2>
                <p className="mb-8 opacity-90">
                  Have a project in mind or just want to say hi? I'm currently
                  open to new opportunities.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Mail size={20} />
                    <div
                      className="flex items-center gap-2 cursor-pointer group tooltip tooltip-bottom"
                      data-tip={isCopied ? "Copied!" : "Click to copy"}
                      onClick={handleCopyEmail}
                    >
                      <span className="group-hover:underline">
                        piyushsingh30503@gmail.com
                      </span>
                      {isCopied ? (
                        <Check size={14} />
                      ) : (
                        <Copy
                          size={14}
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                        />
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <a
                      href="https://www.linkedin.com/in/piyush-singh-0927a2330"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 hover:underline"
                    >
                      <Linkedin size={20} />
                      <span>LinkedIn Profile</span>
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <a
                      href="https://github.com/Piyush-Singh-coder"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 hover:underline"
                    >
                      <Github size={20} />
                      <span>GitHub Profile</span>
                    </a>
                  </div>
                </div>
              </div>
              <div className="mt-12 flex gap-4">
                <a
                  href="https://github.com/Piyush-Singh-coder"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center cursor-pointer hover:bg-white/30 transition-colors"
                >
                  <Github size={20} />
                </a>
                <a
                  href="https://www.linkedin.com/in/piyush-singh-0927a2330"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center cursor-pointer hover:bg-white/30 transition-colors"
                >
                  <Linkedin size={20} />
                </a>
              </div>
            </div>

            <div className="p-10 md:w-1/2">
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Name</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="input input-bordered w-full"
                    required
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Email</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="input input-bordered w-full"
                    required
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Message</span>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="textarea textarea-bordered h-32"
                    placeholder="Your message here..."
                    required
                  ></textarea>
                </div>

                {submitStatus === "error" && (
                  <div className="alert alert-error text-sm py-2">
                    <span>
                      Failed to send. Please check your config used in
                      Contact.tsx or try again later.
                    </span>
                  </div>
                )}

                {submitStatus === "success" && (
                  <div className="alert alert-success text-sm py-2">
                    <span>Message sent successfully!</span>
                  </div>
                )}

                <div className="form-control mt-6">
                  <button
                    type="submit"
                    className="btn btn-primary gap-2"
                    disabled={isSending}
                  >
                    {isSending ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />{" "}
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message <Send size={16} />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
