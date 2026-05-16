import { Mail, MapPin, Phone } from "lucide-react";
import React from "react";
import { 
    FaWhatsapp, 
    FaTelegram, 
    FaLinkedinIn, 
    FaGithub, 
    FaGlobe 
} from "react-icons/fa6";

export const contactInfo = [
  { icon: Mail, label: "Email", value: "adarshyg2005@gmail.com", href: "mailto:adarshyg2005@gmail.com", color: "hover:text-primary" },
  { icon: Phone, label: "Phone", value: "+91 8009087159", href: "tel:+918009087159", color: "hover:text-primary" },
  { icon: FaWhatsapp, label: "WhatsApp", value: "+91 8009087159", href: "https://wa.me/918009087159", color: "hover:text-[#25D366]" },
  { icon: FaTelegram, label: "Telegram", value: "@devaars23_05", href: "https://t.me/devaars23_05", color: "hover:text-[#0088cc]" },
  { icon: MapPin, label: "Location", value: "Lucknow, India", href: "#", color: "hover:text-primary" },
];

export const socialLinks = [
  { 
    icon: FaGlobe, 
    href: "https://adarsy.dev", 
    label: "Website",
    color: "hover:bg-primary"
  },
  { 
    icon: FaLinkedinIn, 
    href: "https://linkedin.com/in/adarsh-kumar-yadav23", 
    label: "LinkedIn",
    color: "hover:bg-[#0077B5]"
  },
  { 
    icon: FaGithub, 
    href: "https://github.com/adarshyadav-web", 
    label: "GitHub",
    color: "hover:bg-[#333]"
  },
  { 
    icon: FaTelegram,
    href: "https://t.me/devaars23_05", 
    label: "Telegram",
    color: "hover:bg-[#0088cc]"
  },
];
