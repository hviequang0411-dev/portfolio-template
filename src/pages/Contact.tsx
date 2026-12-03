import React, { useEffect, useState } from 'react';
import { Mail, Phone, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { GithubIcon, LinkedinIcon, FacebookIcon } from '../components/SocialIcons';
import { DatabaseStatusBadge } from '../components/DatabaseStatusBadge';
import { checkDatabaseHealth, sendContactMessage, type DataSource } from '../services/portfolioApi';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Button } from '../components/Button';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const Contact: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [dataSource, setDataSource] = useState<DataSource>('fallback');
  const [savedSource, setSavedSource] = useState<DataSource>('fallback');

  useEffect(() => {
    let mounted = true;
    checkDatabaseHealth().then((health) => {
      if (mounted) {
        setDataSource(health.connected ? 'mysql' : 'fallback');
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const contactDetails = [
    {
      name: 'Email',
      value: 'quang.hv.work@gmail.com',
      href: 'mailto:quang.hv.work@gmail.com',
      icon: <Mail className="h-4.5 w-4.5" />,
    },
    {
      name: 'Phone',
      value: '+84 987 654 321',
      href: 'tel:+84987654321',
      icon: <Phone className="h-4.5 w-4.5" />,
    },
    {
      name: 'GitHub',
      value: 'github.com/hoangvietquang',
      href: 'https://github.com/hoangvietquang',
      icon: <GithubIcon className="h-4.5 w-4.5" />,
    },
    {
      name: 'LinkedIn',
      value: 'linkedin.com/in/hoangvietquang',
      href: 'https://linkedin.com/in/hoangvietquang',
      icon: <LinkedinIcon className="h-4.5 w-4.5" />,
    },
    {
      name: 'Facebook',
      value: 'facebook.com/hoangvietquang',
      href: 'https://facebook.com/hoangvietquang',
      icon: <FacebookIcon className="h-4.5 w-4.5" />,
    },
  ];

  const validate = (): boolean => {
    const tempErrors: FormErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Full name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address';
    }
    if (!formData.subject.trim()) tempErrors.subject = 'Subject is required';
    if (!formData.message.trim()) {
      tempErrors.message = 'Message content is required';
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = 'Message must be at least 10 characters long';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    const result = await sendContactMessage(formData);
    setIsSubmitting(false);
    if (result.ok) {
      setSavedSource(result.source);
      setDataSource(result.source);
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    } else {
      setSubmitStatus('error');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-14 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-slate-200 dark:border-[#233554]">
        <div className="space-y-3 max-w-2xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0D9488] dark:text-[#64FFDA]">
              07. What&apos;s Next?
            </span>
            <DatabaseStatusBadge source={dataSource} />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0A192F] dark:text-[#E6F1FF] tracking-tight font-heading">
            Get In Touch
          </h1>
          <p className="text-sm sm:text-base text-[#475569] dark:text-[#8892B0] leading-relaxed">
            Have an internship opportunity, Java backend / full-stack engineering role, or technical inquiry? Send a direct message below—stored straight to Cloud MySQL when online.
          </p>
        </div>
      </div>

      {/* Grid: Direct Channels + Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Info Column */}
        <div className="lg:col-span-4 space-y-3.5">
          {contactDetails.map((detail, idx) => (
            <motion.a
              key={detail.name}
              href={detail.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.35, delay: prefersReducedMotion ? 0 : idx * 0.05 }}
              className="glass-card p-4 flex items-center gap-3.5 group"
            >
              <div className="p-2.5 rounded-lg bg-[#0D9488]/10 dark:bg-[#64FFDA]/10 border border-[#0D9488]/25 dark:border-[#64FFDA]/25 text-[#0D9488] dark:text-[#64FFDA] group-hover:bg-[#0D9488] dark:group-hover:bg-[#64FFDA] group-hover:text-white dark:group-hover:text-[#0A192F] transition-colors shrink-0">
                {detail.icon}
              </div>
              <div className="overflow-hidden">
                <h2 className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#8892B0]">
                  {detail.name}
                </h2>
                <p className="text-xs sm:text-sm font-medium text-[#0A192F] dark:text-[#CCD6F6] mt-0.5 truncate">
                  {detail.value}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Form Column */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}
          className="lg:col-span-8 glass-card p-6 sm:p-8 space-y-5"
        >
          <h2 className="text-xl font-bold text-[#0A192F] dark:text-[#E6F1FF] font-heading">
            Send a Direct Message
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-[#8892B0] font-mono">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Alex Nguyen"
                  className={`w-full px-4 py-3 bg-slate-50 dark:bg-[#0A192F] text-[#0A192F] dark:text-[#E6F1FF] border rounded-lg text-sm focus:outline-none transition-all ${
                    errors.name
                      ? 'border-red-400'
                      : 'border-slate-200 dark:border-[#233554] focus:border-[#0D9488] dark:focus:border-[#64FFDA]'
                  }`}
                />
                {errors.name && (
                  <span className="text-xs font-medium text-red-500 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" /> {errors.name}
                  </span>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-[#8892B0] font-mono">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="recruiter@company.com"
                  className={`w-full px-4 py-3 bg-slate-50 dark:bg-[#0A192F] text-[#0A192F] dark:text-[#E6F1FF] border rounded-lg text-sm focus:outline-none transition-all ${
                    errors.email
                      ? 'border-red-400'
                      : 'border-slate-200 dark:border-[#233554] focus:border-[#0D9488] dark:focus:border-[#64FFDA]'
                  }`}
                />
                {errors.email && (
                  <span className="text-xs font-medium text-red-500 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" /> {errors.email}
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="subject" className="text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-[#8892B0] font-mono">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="Java Backend / Full-Stack Opportunity"
                className={`w-full px-4 py-3 bg-slate-50 dark:bg-[#0A192F] text-[#0A192F] dark:text-[#E6F1FF] border rounded-lg text-sm focus:outline-none transition-all ${
                  errors.subject
                    ? 'border-red-400'
                    : 'border-slate-200 dark:border-[#233554] focus:border-[#0D9488] dark:focus:border-[#64FFDA]'
                }`}
              />
              {errors.subject && (
                <span className="text-xs font-medium text-red-500 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" /> {errors.subject}
                </span>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-[#8892B0] font-mono">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={5}
                placeholder="Write your message here..."
                className={`w-full px-4 py-3 bg-slate-50 dark:bg-[#0A192F] text-[#0A192F] dark:text-[#E6F1FF] border rounded-lg text-sm focus:outline-none transition-all resize-none ${
                  errors.message
                    ? 'border-red-400'
                    : 'border-slate-200 dark:border-[#233554] focus:border-[#0D9488] dark:focus:border-[#64FFDA]'
                }`}
              />
              {errors.message && (
                <span className="text-xs font-medium text-red-500 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" /> {errors.message}
                </span>
              )}
            </div>

            <AnimatePresence>
              {submitStatus === 'success' && (
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="flex items-center gap-2.5 p-4 rounded-lg bg-[#0D9488]/10 dark:bg-[#64FFDA]/10 text-[#0D9488] dark:text-[#64FFDA] border border-[#0D9488]/30 dark:border-[#64FFDA]/30 text-sm font-medium"
                >
                  <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
                  <span>
                    {savedSource === 'mysql'
                      ? 'Message saved directly to Cloud MySQL (contact_messages)! I will get back to you shortly.'
                      : 'Message queued locally while the API is offline. Feel free to email me directly as well!'}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              disabled={isSubmitting}
              icon={
                isSubmitting ? (
                  <span className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )
              }
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </Button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
