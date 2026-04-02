'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Facebook, Instagram, Twitter } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  const socialLinks = [
    { href: '#', label: 'Facebook', Icon: Facebook },
    { href: '#', label: 'Instagram', Icon: Instagram },
    { href: '#', label: 'Twitter', Icon: Twitter },
  ];

  return (
    <footer className="relative overflow-hidden bg-card text-card-foreground">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-t from-card via-card/95 to-background/40" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="container mx-auto px-4 py-16 relative z-10">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center md:text-start"
          >
            <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 3 }}
                transition={{ type: 'spring', stiffness: 200 }}
                className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center"
              >
                <Image 
                  src="/logo.png" 
                  alt="logo" 
                  width={32} 
                  height={32}
                  className="object-contain"
                />
              </motion.div>

              <h3 className="text-2xl font-display font-bold text-foreground">
                {t('footer.brand')}
              </h3>
            </div>

            <p className="text-muted-foreground max-w-xs mx-auto md:mx-0 leading-relaxed">
              {t('footer.description')}
            </p>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-center"
          >
            <h4 className="text-lg font-display font-semibold mb-5 text-foreground">
              {t('footer.contactTitle')}
            </h4>

            <div className="space-y-4 text-muted-foreground">
              <p className="flex items-center justify-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                {t('footer.location')}
              </p>
              <p className="flex items-center justify-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                +20 1000000000
              </p>
              <p className="flex items-center justify-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                {t('footer.hours')}
              </p>
            </div>
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-center md:text-end"
          >
            <h4 className="text-lg font-display font-semibold mb-5 text-foreground">
              {t('footer.followTitle')}
            </h4>

            <div className="flex items-center justify-center md:justify-end gap-4">
              {socialLinks.map((social, index) => {
                const IconComponent = social.Icon;
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    whileHover={{ scale: 1.15, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-11 h-11 rounded-full bg-primary/10 hover:bg-primary/80 backdrop-blur
                               flex items-center justify-center transition-colors duration-300 group"
                    aria-label={social.label}
                  >
                    <IconComponent className="w-5 h-5 text-foreground group-hover:text-primary-foreground transition-colors" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-border/50 to-transparent mb-8" />

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-muted-foreground text-sm space-y-2"
        >
          <p>
            © {new Date().getFullYear()} {t('footer.brand')} — {t('footer.rights')}
          </p>

          <p dir="ltr" className="flex items-center justify-center gap-1">
            {t('footer.designedBy')}
            <a
              href="https://www.facebook.com/ENSEGYPTEG"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary hover:underline transition-colors"
            >
              ENS
            </a>
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
