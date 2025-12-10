import Link from "next/link"
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Youtube, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-[#0f3320] text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <span className="text-[#1a5632] font-bold text-lg">NPTF</span>
              </div>
              <div>
                <p className="font-bold leading-tight">Nigeria Police</p>
                <p className="font-bold leading-tight">Trust Fund</p>
              </div>
            </div>
            <p className="text-green-200 mb-6 leading-relaxed">
              The Nigeria Police Trust Fund is committed to building a modern, well-equipped, and professional police
              force for a safer Nigeria.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="bg-white/10 hover:bg-[#c9a227] p-2 rounded-full transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="bg-white/10 hover:bg-[#c9a227] p-2 rounded-full transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="bg-white/10 hover:bg-[#c9a227] p-2 rounded-full transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="bg-white/10 hover:bg-[#c9a227] p-2 rounded-full transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="bg-white/10 hover:bg-[#c9a227] p-2 rounded-full transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-green-200 hover:text-[#c9a227] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-green-200 hover:text-[#c9a227] transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/news" className="text-green-200 hover:text-[#c9a227] transition-colors">
                  News & Updates
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-green-200 hover:text-[#c9a227] transition-colors">
                  Photo Gallery
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-green-200 hover:text-[#c9a227] transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-green-200 hover:text-[#c9a227] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6">Our Services</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/services#training" className="text-green-200 hover:text-[#c9a227] transition-colors">
                  Training Programs
                </Link>
              </li>
              <li>
                <Link href="/services#equipment" className="text-green-200 hover:text-[#c9a227] transition-colors">
                  Equipment Support
                </Link>
              </li>
              <li>
                <Link href="/services#infrastructure" className="text-green-200 hover:text-[#c9a227] transition-colors">
                  Infrastructure
                </Link>
              </li>
              <li>
                <Link href="/services#welfare" className="text-green-200 hover:text-[#c9a227] transition-colors">
                  Welfare Programs
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin className="h-5 w-5 text-[#c9a227] flex-shrink-0 mt-1" />
                <span className="text-green-200">
                  Plot 123, Constitution Avenue, Central Business District, Abuja, Nigeria
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="h-5 w-5 text-[#c9a227] flex-shrink-0" />
                <a href="tel:+2349012345678" className="text-green-200 hover:text-[#c9a227] transition-colors">
                  +234 901 234 5678
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="h-5 w-5 text-[#c9a227] flex-shrink-0" />
                <a href="mailto:info@nptf.gov.ng" className="text-green-200 hover:text-[#c9a227] transition-colors">
                  info@nptf.gov.ng
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-green-800">
        <div className="container mx-auto px-4 py-6 flex flex-wrap justify-between items-center gap-4 text-sm text-green-200">
          <p>© 2025 Nigeria Police Trust Fund. All Rights Reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-[#c9a227] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#c9a227] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
