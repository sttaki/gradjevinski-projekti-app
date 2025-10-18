'use client'

import { useState } from 'react'
import Link from 'next/link'
import { MapPin, Menu, X, Building2, AlertTriangle, Home } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="bg-primary-600 p-2 rounded-lg">
              <Building2 className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">
              Građevinski Projekti
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              href="/" 
              className="flex items-center space-x-1 text-gray-700 hover:text-primary-600 transition-colors"
            >
              <Home className="h-4 w-4" />
              <span>Početna</span>
            </Link>
            <Link 
              href="/mapa" 
              className="flex items-center space-x-1 text-gray-700 hover:text-primary-600 transition-colors"
            >
              <MapPin className="h-4 w-4" />
              <span>Mapa</span>
            </Link>
            <Link 
              href="/projekti" 
              className="flex items-center space-x-1 text-gray-700 hover:text-primary-600 transition-colors"
            >
              <Building2 className="h-4 w-4" />
              <span>Projekti</span>
            </Link>
            <Link 
              href="/prijave" 
              className="flex items-center space-x-1 text-gray-700 hover:text-primary-600 transition-colors"
            >
              <AlertTriangle className="h-4 w-4" />
              <span>Prijave</span>
            </Link>
            <Link 
              href="/nova-prijava" 
              className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
            >
              Nova Prijava
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-primary-600 hover:bg-gray-100"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gray-50 rounded-lg mt-2">
              <Link 
                href="/" 
                className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 block px-3 py-2 rounded-md"
                onClick={() => setIsMenuOpen(false)}
              >
                <Home className="h-4 w-4" />
                <span>Početna</span>
              </Link>
              <Link 
                href="/mapa" 
                className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 block px-3 py-2 rounded-md"
                onClick={() => setIsMenuOpen(false)}
              >
                <MapPin className="h-4 w-4" />
                <span>Mapa</span>
              </Link>
              <Link 
                href="/projekti" 
                className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 block px-3 py-2 rounded-md"
                onClick={() => setIsMenuOpen(false)}
              >
                <Building2 className="h-4 w-4" />
                <span>Projekti</span>
              </Link>
              <Link 
                href="/prijave" 
                className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 block px-3 py-2 rounded-md"
                onClick={() => setIsMenuOpen(false)}
              >
                <AlertTriangle className="h-4 w-4" />
                <span>Prijave</span>
              </Link>
              <Link 
                href="/nova-prijava" 
                className="bg-primary-600 text-white px-3 py-2 rounded-md hover:bg-primary-700 block text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Nova Prijava
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
