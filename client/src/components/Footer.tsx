import { Link } from "wouter";
import { Code, Linkedin, Twitter, Instagram, Github } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <div className="flex items-center mb-4">
              <Code className="text-2xl text-primary mr-3" size={32} />
              <span className="text-xl font-bold">StartInDev Groupe</span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Des solutions digitales sur mesure pour vos univers. Expert en hospitality, e-commerce et entertainment.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-300 hover:text-primary transition-colors"
                data-testid="social-linkedin"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-primary transition-colors"
                data-testid="social-twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-primary transition-colors"
                data-testid="social-instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-primary transition-colors"
                data-testid="social-github"
              >
                <Github size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Nos Services</h3>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a
                  href="https://startindev.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                  data-testid="footer-hospitality"
                >
                  Hospitality
                </a>
              </li>
              <li>
                <Link
                  href="/ecommerce"
                  className="hover:text-primary transition-colors"
                  data-testid="footer-ecommerce"
                >
                  E-Commerce
                </Link>
              </li>
              <li>
                <Link
                  href="/entertainment"
                  className="hover:text-primary transition-colors"
                  data-testid="footer-entertainment"
                >
                  Entertainment
                </Link>
              </li>
              <li>
                <a
                  href="https://startindev.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                  data-testid="footer-consulting"
                >
                  Consulting
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a
                  href="https://startindev.com/contact"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                  data-testid="footer-contact"
                >
                  Nous contacter
                </a>
              </li>
              <li>
                <a
                  href="https://startindev.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                  data-testid="footer-audit"
                >
                  Audit gratuit
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors" data-testid="footer-blog">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors" data-testid="footer-careers">
                  Carrières
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2025 StartInDev Groupe. Tous droits réservés.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-primary text-sm transition-colors" data-testid="footer-legal">
              Mentions légales
            </a>
            <a href="#" className="text-gray-400 hover:text-primary text-sm transition-colors" data-testid="footer-privacy">
              Politique de confidentialité
            </a>
            <a href="#" className="text-gray-400 hover:text-primary text-sm transition-colors" data-testid="footer-terms">
              CGV
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
