"use client";

import { motion } from "motion/react";
import { Building2, Users, Award, TrendingUp } from "lucide-react";

const stats = [
  { icon: Building2, value: "500+", label: "Projetos Concluídos" },
  { icon: Users, value: "350+", label: "Clientes Satisfeitos" },
  { icon: Award, value: "15+", label: "Anos de Experiência" },
  { icon: TrendingUp, value: "98%", label: "Taxa de Satisfação" }
];

export function Clients() {
  return (
    <section className="py-20 px-4 bg-white dark:bg-gray-800">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="mb-6 text-gray-900 dark:text-white">
            Clientes e Parceiros
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Nós sabemos que grandes feitos só são alcançados juntos,
            e é por isso que nos orgulhamos de nossos clientes e parceiros.
            Eles são reflexo do nosso comprometimento com a qualidade e 
            satisfação. São a base e os coautores de nossa história de sucesso
            e qualidade, escrita e construída ao longo de mais de 15 anos,
            que se tornou hoje referência no mercado.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                <stat.icon className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
              <div className="text-3xl md:text-4xl text-green-600 dark:text-green-400 mb-2">
                {stat.value}
              </div>
              <p className="text-gray-600 dark:text-gray-300">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-items-center opacity-60"
        >
          {[...Array(5)].map((_, index) => (
            <div
              key={index}
              className="w-32 h-20 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center"
            >
              <span className="text-gray-400 dark:text-gray-500 text-xs">Logo Cliente {index + 1}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
