import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, Code2, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon, FacebookIcon } from './SocialIcons';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'Email', icon: <Mail className="h-4 w-4" />, href: 'mailto:quang.hv.work@gmail.com' },
    { name: 'Phone', icon: <Phone className="h-4 w-4" />, href: 'tel:+84987654321' },
    { name: 'GitHub', icon: <GithubIcon className="h-4 w-4" />, href: 'https://github.com/hoangvietquang' },
    { name: 'LinkedIn', icon: <LinkedinIcon className="h-4 w-4" />, href: 'https://linkedin.com/in/hoangvietquang' },
    { name: 'Facebook', icon: <FacebookIcon className="h-4 w-4" />, href: 'https://facebook.com/hoangvietquang' },
  ];

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: 'Experience', path: '/experience' },
    { name: 'Skills', path: '/skills' },
    { name: 'About', path: '/about' },
    { name: 'Certifications', path: '/certifications' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <footer className="bg-[#EFECE4]/70 dark:bg-[#151412] border-t border-[#171614]/10 dark:border-[#F5F2EB]/10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#171614]/10 dark:border-[#F5F2EB]/10">
          {/* Col 1: Brand & Bio (5 cols) */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5 text-[#171614] dark:text-[#F5F2EB] font-bold text-xl font-heading">
              <div className="w-7 h-7 rounded-lg bg-[#FF5A36] text-[#F5F2EB] flex items-center justify-center">
                <Code2 className="h-4 w-4" />
              </div>
              <span>Hoang Viet Quang</span>
              <span className="text-[#FF5A36] font-mono text-xs">/2026</span>
            </div>
            <p className="text-[#4A4740] dark:text-[#B8B2A6] text-sm max-w-sm leading-relaxed">
              Final-year Software Engineering student specialized in resilient Java Backend microservices, Transactional Outbox architectures, MySQL/PostgreSQL schemas, and React 19 interfaces.
            </p>
            <div className="pt-1 font-mono text-xs text-[#767167] dark:text-[#857F74]">
              Hanoi, Vietnam • Open to Intern &amp; Fresher Roles
            </div>
          </div>

          {/* Col 2: Directory Index (4 cols) */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-mono font-semibold text-[#767167] dark:text-[#857F74] tracking-[0.18em] uppercase mb-4">
              Index // Directory
            </h3>
            <ul className="grid grid-cols-2 gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-1 text-sm text-[#4A4740] dark:text-[#B8B2A6] hover:text-[#FF5A36] dark:hover:text-[#FF5A36] transition-colors"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-0.5 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Direct Channels (3 cols) */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs font-mono font-semibold text-[#767167] dark:text-[#857F74] tracking-[0.18em] uppercase">
              Channels // Direct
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
                  className="p-2.5 rounded-lg bg-[#F6F3EC] dark:bg-[#1D1C19] text-[#4A4740] dark:text-[#B8B2A6] hover:text-[#FF5A36] dark:hover:text-[#FF5A36] border border-[#171614]/10 dark:border-[#F5F2EB]/10 hover:border-[#FF5A36]/50 transition-all duration-200"
                >
                  {item.icon}
                </a>
              ))}
            </div>
            <p className="text-xs font-mono text-[#767167] dark:text-[#857F74]">
              quang.hv.work@gmail.com
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-[#767167] dark:text-[#857F74]">
          <p>© {currentYear} Hoang Viet Quang. Crafted with React 19, Spring Boot 3 &amp; MySQL 8.0.</p>
          <p className="text-[11px]">Editorial Tech Edition • Warm Graphite &amp; Coral</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
