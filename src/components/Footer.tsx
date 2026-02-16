import { Linkedin, Twitter, Github, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">L</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900">Lanes</h3>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              AI-powered logistics quote comparison platform. Save time and money by automating your carrier quote analysis.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-9 h-9 bg-white border border-slate-200 rounded-lg flex items-center justify-center hover:border-slate-300 hover:shadow-sm transition-all"
              >
                <Twitter className="w-4 h-4 text-slate-700" />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-white border border-slate-200 rounded-lg flex items-center justify-center hover:border-slate-300 hover:shadow-sm transition-all"
              >
                <Linkedin className="w-4 h-4 text-slate-700" />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-white border border-slate-200 rounded-lg flex items-center justify-center hover:border-slate-300 hover:shadow-sm transition-all"
              >
                <Github className="w-4 h-4 text-slate-700" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Product</h4>
            <ul className="space-y-3">
              <li>
                <a href="#features" className="text-slate-600 hover:text-slate-900 text-sm transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-slate-600 hover:text-slate-900 text-sm transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-600 hover:text-slate-900 text-sm transition-colors">
                  API Documentation
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-600 hover:text-slate-900 text-sm transition-colors">
                  Integrations
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Solutions</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-slate-600 hover:text-slate-900 text-sm transition-colors">
                  Freight Forwarders
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-600 hover:text-slate-900 text-sm transition-colors">
                  Procurement Teams
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-600 hover:text-slate-900 text-sm transition-colors">
                  Logistics Managers
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-600 hover:text-slate-900 text-sm transition-colors">
                  Enterprise
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Company</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-slate-600 hover:text-slate-900 text-sm transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-600 hover:text-slate-900 text-sm transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-600 hover:text-slate-900 text-sm transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#contact" className="text-slate-600 hover:text-slate-900 text-sm transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-600 text-sm">
              © 2026 Lanes. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-slate-600 hover:text-slate-900 text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-slate-600 hover:text-slate-900 text-sm transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-slate-600 hover:text-slate-900 text-sm transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
