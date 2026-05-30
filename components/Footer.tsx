import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-gray-100 bg-white py-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          
          {/* Coloana 1: Info Brand */}
          <div className="flex flex-col gap-2">
            <h3 className="text-lg font-bold text-gray-900">ProiectulMeu</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Construim soluții digitale moderne, punând accent pe performanță și experiența utilizatorului.
            </p>
          </div>

          {/* Coloana 2: Link-uri Rapide */}
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-400">Navigare</h4>
            <nav className="flex flex-col gap-2">
              <a href="/despre" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">Despre Noi</a>
              <a href="/servicii" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">Servicii</a>
              <a href="/contact" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">Contact</a>
            </nav>
          </div>

          {/* Coloana 3: Legal & Contact */}
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-400">Legal</h4>
            <nav className="flex flex-col gap-2 text-sm text-gray-600">
              <a href="/termeni" className="hover:text-blue-600 transition-colors">Termeni și Condiții</a>
              <a href="/confidentialitate" className="hover:text-blue-600 transition-colors">Politică de Confidențialitate</a>
              <span className="mt-2 text-gray-400 italic">contact@proiectulmeu.ro</span>
            </nav>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-10 border-t border-gray-50 pt-6 text-center">
          <p className="text-xs text-gray-400">
            © {currentYear} ProiectulMeu. Toate drepturile rezervate.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
