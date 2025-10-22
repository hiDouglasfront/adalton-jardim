"use client";

import { motion } from "motion/react";
import { Eye, Award, Zap, Leaf } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

const values = [
  {
    icon: Eye,
    title: "Visão",
    description: "Ser uma empresa reconhecida pela excelência, qualidade e competência no que executa e no atendimento, superando as expectativas de seus clientes."
  },
  {
    icon: Award,
    title: "Confiança",
    description: "Construímos relacionamentos duradouros baseados em transparência, profissionalismo e comprometimento com resultados excepcionais."
  },
  {
    icon: Zap,
    title: "Agilidade",
    description: "Respondemos rapidamente às necessidades dos nossos clientes, com soluções eficientes e equipes altamente capacitadas."
  },
  {
    icon: Leaf,
    title: "Sustentabilidade",
    description: "Utilizamos práticas ecológicas e sustentáveis, respeitando o meio ambiente e promovendo o desenvolvimento verde."
  }
];

export function Values() {
  return (
    <section id="valor" className="py-20 px-4 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative w-full h-96 flex items-center justify-center">
              <div className="absolute inset-0 bg-green-500/20 rounded-full blur-3xl" />
              <Leaf className="w-64 h-64 text-green-600 dark:text-green-400 opacity-30" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-8">
              <span className="text-green-600 dark:text-green-400 uppercase tracking-wider">
                Nossos Valores
              </span>
              <h2 className="mt-4 mb-4 text-gray-900 dark:text-white">
                Valor que damos a você
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-lg">
                Nossos valores fundamentais guiam cada projeto e decisão,
                garantindo excelência e satisfação em todos os serviços prestados.
              </p>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              {values.map((value, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-white dark:bg-gray-800 rounded-lg px-6 border-none shadow-md"
                >
                  <AccordionTrigger className="hover:no-underline py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center flex-shrink-0">
                        <value.icon className="w-5 h-5 text-green-600 dark:text-green-400" />
                      </div>
                      <h3 className="text-gray-900 dark:text-white">{value.title}</h3>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 dark:text-gray-300 pb-6">
                    {value.description}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
