import { Building2, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-primary-600 p-2 rounded-lg">
                <Building2 className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold">Građevinski Projekti</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Inovativno rešenje za praćenje građevinskih projekata i prijavu komunalnih problema 
              u urbanim sredinama. Povezujemo građane, investitore i gradske službe.
            </p>
            <div className="flex space-x-4">
              <div className="flex items-center space-x-2 text-gray-300">
                <Mail className="h-4 w-4" />
                <span>info@gradjevinski-projekti.rs</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Brze veze</h3>
            <ul className="space-y-2">
              <li>
                <a href="/mapa" className="text-gray-300 hover:text-white transition-colors">
                  Interaktivna mapa
                </a>
              </li>
              <li>
                <a href="/projekti" className="text-gray-300 hover:text-white transition-colors">
                  Aktivni projekti
                </a>
              </li>
              <li>
                <a href="/prijave" className="text-gray-300 hover:text-white transition-colors">
                  Prijave problema
                </a>
              </li>
              <li>
                <a href="/nova-prijava" className="text-gray-300 hover:text-white transition-colors">
                  Nova prijava
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Kontakt</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-gray-300">
                <MapPin className="h-4 w-4" />
                <span>Beograd, Srbija</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <Phone className="h-4 w-4" />
                <span>+381 11 123 4567</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <Mail className="h-4 w-4" />
                <span>podrska@gradjevinski-projekti.rs</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Građevinski Projekti. Sva prava zadržana.</p>
        </div>
      </div>
    </footer>
  )
}
