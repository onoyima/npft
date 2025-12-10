"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Phone, Mail, Facebook, Twitter, Linkedin, Youtube, Instagram, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"

const navigation = [
  { name: "Home", href: "/" },
  {
    name: "Who We Are",
    href: "/about",
    children: [
      { name: "About Us", href: "/about" },
      { name: "Vision & Mission", href: "/about#vision" },
      { name: "Core Values", href: "/about#values" },
    ],
  },
  {
    name: "Services",
    href: "/services",
    children: [
      { name: "Training Programs", href: "/services#training" },
      { name: "Equipment Support", href: "/services#equipment" },
      { name: "Infrastructure", href: "/services#infrastructure" },
    ],
  },
  {
    name: "Media",
    href: "/news",
    children: [
      { name: "News", href: "/news" },
      { name: "Photo Gallery", href: "/gallery" },
      { name: "Press Releases", href: "/press" },
    ],
  },
  { name: "FAQ's", href: "/faq" },
  { name: "Contact", href: "/contact" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  return (
    <header className="w-full">
      {/* Top Bar */}
      <div className="bg-[#1a5632] text-white">
        <div className="container mx-auto px-4 py-2 flex flex-wrap justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <a href="tel:+2349012345678" className="flex items-center gap-2 hover:text-green-200 transition-colors">
              <Phone className="h-4 w-4" />
              <span className="hidden sm:inline">+234 901 234 5678</span>
            </a>
            <a
              href="mailto:info@nptf.gov.ng"
              className="flex items-center gap-2 hover:text-green-200 transition-colors"
            >
              <Mail className="h-4 w-4" />
              <span className="hidden sm:inline">info@nptf.gov.ng</span>
            </a>
          </div>
          <div className="flex items-center gap-3">
            <a href="#" aria-label="Facebook" className="hover:text-green-200 transition-colors">
              <Facebook className="h-4 w-4" />
            </a>
            <a href="#" aria-label="Twitter" className="hover:text-green-200 transition-colors">
              <Twitter className="h-4 w-4" />
            </a>
            <a href="#" aria-label="LinkedIn" className="hover:text-green-200 transition-colors">
              <Linkedin className="h-4 w-4" />
            </a>
            <a href="#" aria-label="YouTube" className="hover:text-green-200 transition-colors">
              <Youtube className="h-4 w-4" />
            </a>
            <a href="#" aria-label="Instagram" className="hover:text-green-200 transition-colors">
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <div className="w-14 h-14 bg-[#1a5632] rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">NPTF</span>
              </div>
              <div className="hidden sm:block">
                <p className="font-bold text-[#1a5632] text-lg leading-tight">Nigeria Police</p>
                <p className="font-bold text-[#1a5632] text-lg leading-tight">Trust Fund</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navigation.map((item) => (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => item.children && setOpenDropdown(item.name)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className="flex items-center gap-1 px-4 py-2 text-gray-700 hover:text-[#1a5632] font-medium transition-colors"
                  >
                    {item.name}
                    {item.children && <ChevronDown className="h-4 w-4" />}
                  </Link>
                  {item.children && openDropdown === item.name && (
                    <div className="absolute top-full left-0 bg-white shadow-lg rounded-md py-2 min-w-48 z-50">
                      {item.children.map((child) => (
                        <Link
                          key={child.name}
                          href={child.href}
                          className="block px-4 py-2 text-gray-700 hover:bg-[#1a5632] hover:text-white transition-colors"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t">
            <div className="container mx-auto px-4 py-4 space-y-2">
              {navigation.map((item) => (
                <div key={item.name}>
                  <Link
                    href={item.href}
                    className="block px-4 py-2 text-gray-700 hover:bg-[#1a5632] hover:text-white rounded-md transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                  {item.children && (
                    <div className="pl-6 space-y-1 mt-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.name}
                          href={child.href}
                          className="block px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-md transition-colors text-sm"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
