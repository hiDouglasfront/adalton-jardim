"use client";

import { useState, useEffect } from "react";
import { Home, Briefcase, Award, Phone, Moon, Sun, Menu, X } from "lucide-react";
import { Button } from "./ui/button";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm shadow-md"
          : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("home");
            }}
            className="flex items-center gap-2 text-green-600 dark:text-green-400"
          >
            <span className="text-xl">Adalton</span>
            <span className="text-xl">Jardinagem</span>
          </a>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8">
            <li>
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("home");
                }}
                className={`flex items-center gap-2 transition-colors ${
                  scrolled
                    ? "text-gray-700 dark:text-gray-200 hover:text-green-600 dark:hover:text-green-400"
                    : "text-white hover:text-green-300"
                }`}
              >
                <Home className="w-5 h-5" />
                <span>Início</span>
              </a>
            </li>
            <li>
              <a
                href="#servicos"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("servicos");
                }}
                className={`flex items-center gap-2 transition-colors ${
                  scrolled
                    ? "text-gray-700 dark:text-gray-200 hover:text-green-600 dark:hover:text-green-400"
                    : "text-white hover:text-green-300"
                }`}
              >
                <Briefcase className="w-5 h-5" />
                <span>Serviços</span>
              </a>
            </li>
            <li>
              <a
                href="#valor"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("valor");
                }}
                className={`flex items-center gap-2 transition-colors ${
                  scrolled
                    ? "text-gray-700 dark:text-gray-200 hover:text-green-600 dark:hover:text-green-400"
                    : "text-white hover:text-green-300"
                }`}
              >
                <Award className="w-5 h-5" />
                <span>Valor</span>
              </a>
            </li>
            <li>
              <a
                href="#contato"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("contato");
                }}
                className={`flex items-center gap-2 transition-colors ${
                  scrolled
                    ? "text-gray-700 dark:text-gray-200 hover:text-green-600 dark:hover:text-green-400"
                    : "text-white hover:text-green-300"
                }`}
              >
                <Phone className="w-5 h-5" />
                <span>Contato</span>
              </a>
            </li>
          </ul>

          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setDarkMode(!darkMode)}
              className={scrolled ? "text-gray-700 dark:text-gray-200" : "text-white"}
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className={`md:hidden ${scrolled ? "text-gray-700 dark:text-gray-200" : "text-white"}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 py-4 bg-white dark:bg-gray-900 rounded-lg shadow-lg">
            <ul className="flex flex-col gap-4 px-4">
              <li>
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("home");
                  }}
                  className="flex items-center gap-2 text-gray-700 dark:text-gray-200 hover:text-green-600 dark:hover:text-green-400"
                >
                  <Home className="w-5 h-5" />
                  <span>Início</span>
                </a>
              </li>
              <li>
                <a
                  href="#servicos"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("servicos");
                  }}
                  className="flex items-center gap-2 text-gray-700 dark:text-gray-200 hover:text-green-600 dark:hover:text-green-400"
                >
                  <Briefcase className="w-5 h-5" />
                  <span>Serviços</span>
                </a>
              </li>
              <li>
                <a
                  href="#valor"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("valor");
                  }}
                  className="flex items-center gap-2 text-gray-700 dark:text-gray-200 hover:text-green-600 dark:hover:text-green-400"
                >
                  <Award className="w-5 h-5" />
                  <span>Valor</span>
                </a>
              </li>
              <li>
                <a
                  href="#contato"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("contato");
                  }}
                  className="flex items-center gap-2 text-gray-700 dark:text-gray-200 hover:text-green-600 dark:hover:text-green-400"
                >
                  <Phone className="w-5 h-5" />
                  <span>Contato</span>
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
