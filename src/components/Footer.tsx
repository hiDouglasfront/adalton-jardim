import { Leaf, Facebook, Instagram, Home as HomeIcon } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-black text-white py-12 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <a href="#" className="flex items-center gap-2 mb-4">
              <span className="text-xl">Adalton</span>
              <span className="text-xl text-green-400">Jardinagem</span>
              <Leaf className="w-6 h-6 text-green-400" />
            </a>
            <p className="text-gray-400">
              Transformando espaços verdes com excelência e dedicação há mais de 15 anos.
            </p>
          </div>
          
          <div>
            <h3 className="mb-4 text-green-400">Sobre</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#home" className="hover:text-green-400 transition-colors">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-green-400 transition-colors">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#valor" className="hover:text-green-400 transition-colors">
                  Nossos Valores
                </a>
              </li>
              <li>
                <a href="#contato" className="hover:text-green-400 transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="mb-4 text-green-400">Siga-nos</h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-center md:text-left">
            &copy; 2025 Adalton Jardinagem. Todos os direitos reservados.
          </p>
          <div className="flex gap-6 text-gray-400 text-sm">
            <a href="#" className="hover:text-green-400 transition-colors">
              Termos & Condições
            </a>
            <a href="#" className="hover:text-green-400 transition-colors">
              Política de Privacidade
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
