import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon, FacebookIcon } from './SocialIcons';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'GitHub', icon: <GithubIcon className="h-4 w-4" />, href: 'https://github.com/hoangvietquang' },
    { name: 'LinkedIn', icon: <LinkedinIcon className="h-4 w-4" />, href: 'https://linkedin.com/in/hoangvietquang' },
    { name: 'Facebook', icon: <FacebookIcon className="h-4 w-4" />, href: 'https://facebook.com/hoangvietquang' },
    { name: 'Email', icon: <Mail className="h-4 w-4" />, href: 'mailto:quang.hv.work@gmail.com' },
    { name: 'Phone', icon: <Phone className="h-4 w-4" />, href: 'tel:+84987654321' },
  ];

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Experience', path: '/experience' },
    { name: 'Projects', path: '/projects' },
    { name: 'Skills', path: '/skills' },
    { name: 'Certifications', path: '/certifications' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <footer className="relative z-10 border-t border-slate-200 dark:border-[#233554] bg-[#EEF2F6]/60 dark:bg-[#071324] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-slate-200 dark:border-[#233554]">
          {/* Col 1: Brand & Summary */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded border border-[#0D9488] dark:border-[#64FFDA] text-[#0D9488] dark:text-[#64FFDA] font-mono text-xs font-bold">
                Q
              </div>
              <span className="font-heading font-bold text-lg text-[#0A192F] dark:text-[#E6F1FF]">
                Hoang Viet Quang
              </span>
            </div>
            <p className="text-sm text-[#475569] dark:text-[#8892B0] max-w-sm leading-relaxed">
              Software Engineer focused on building resilient Java Backend microservices, transactional outbox architectures, normalized MySQL &amp; PostgreSQL databases, and clean React interfaces.
            </p>
            <p className="font-mono text-xs text-[#0D9488] dark:text-[#64FFDA]">
              Hanoi, Vietnam • Available for Intern &amp; Fresher Roles
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-mono font-semibold text-[#0D9488] dark:text-[#64FFDA] tracking-widest uppercase mb-4">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-1 text-sm text-[#475569] dark:text-[#A8B2D1] hover:text-[#0D9488] dark:hover:text-[#64FFDA] transition-colors"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-0.5 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Direct Channels */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs font-mono font-semibold text-[#0D9488] dark:text-[#64FFDA] tracking-widest uppercase">
              Connect
            </h3>
            <div className="flex flex-wrap gap-2">
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  title={item.name}
                  className="p-2.5 rounded-lg bg-white dark:bg-[#112240] text-[#475569] dark:text-[#A8B2D1] hover:text-[#0D9488] dark:hover:text-[#64FFDA] border border-slate-200 dark:border-[#233554] hover:border-[#0D9488] dark:hover:border-[#64FFDA] transition-all duration-200"
                >
                  {item.icon}
                </a>
              ))}
            </div>
            <p className="text-xs font-mono text-[#64748B] dark:text-[#8892B0]">
              quang.hv.work@gmail.com
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-[#64748B] dark:text-[#8892B0]">
          <p>Designed &amp; Built by Hoang Viet Quang • {currentYear}</p>
          <p>React 19 + Spring Boot 3 + Cloud MySQL 8.0</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
