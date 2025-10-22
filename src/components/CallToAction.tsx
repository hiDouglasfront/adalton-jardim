"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";
import { Button } from "./ui/button";

const services = [
  "Jardinagem",
  "Paisagismo",
  "Poda e Corte de Grama",
  "Remoção de árvores",
  "Adubação e reposição de plantas",
  "Administração e manutenção de jardins",
  "Formação de jardins",
  "Limpeza e Conservação",
  "Controle de Pragas e Tratamento de doenças"
];

export function CallToAction() {
  const scrollToContact = () => {
    const element = document.getElementById("contato");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="servicos" className="py-20 px-4 bg-gradient-to-br from-green-600 to-green-800 dark:from-green-800 dark:to-green-950">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-white mb-4">Nossas Soluções</h2>
          <p className="text-white/90 text-xl max-w-2xl mx-auto">
            Oferecemos uma ampla gama de serviços profissionais de jardinagem e paisagismo
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-2xl p-8 md:p-12 shadow-2xl"
        >
          <ul className="grid md:grid-cols-2 gap-4 mb-8">
            {services.map((service, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="flex items-start gap-3"
              >
                <div className="w-6 h-6 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-4 h-4 text-green-600 dark:text-green-400" />
                </div>
                <span className="text-gray-700 dark:text-gray-200">{service}</span>
              </motion.li>
            ))}
          </ul>

          <div className="text-center">
            <Button
              size="lg"
              onClick={scrollToContact}
              className="bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-800"
            >
              Entrar em contato
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
