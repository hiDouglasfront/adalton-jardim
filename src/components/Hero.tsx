"use client";

import { motion } from "motion/react";
import { Leaf, ArrowRight, Phone } from "lucide-react";
import { Button } from "./ui/button";

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById("contato");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1630308058351-fd4bc4314931?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMG5hdHVyZSUyMHBsYW50c3xlbnwxfHx8fDE3NjExNTU4Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`
        }}
      >
        {/* Improved gradient overlay for better contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/70 to-black/60 dark:from-black/90 dark:via-black/80 dark:to-black/70" />
      </div>
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            {/* Badge/Tag */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-green-500/20 backdrop-blur-sm border border-green-500/30 rounded-full px-4 py-2 mb-8"
            >
              <Leaf className="w-5 h-5 text-green-400" />
              <span className="text-green-400 text-sm">Mais de 15 anos de experiência</span>
            </motion.div>

            {/* Main Heading with better hierarchy */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-white mb-6 leading-tight"
            >
              <span className="block text-5xl md:text-7xl lg:text-8xl">
                Soluções de
              </span>
              <span className="block text-5xl md:text-7xl lg:text-8xl text-green-400">
                Alta Qualidade
              </span>
              <span className="block text-3xl md:text-4xl lg:text-5xl mt-2 text-white/90">
                em Jardinagem
              </span>
            </motion.h1>

            {/* Description with better readability */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="bg-white/10 dark:bg-white/5 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/20 mb-8"
            >
              <p className="text-white/95 text-lg md:text-xl leading-relaxed mb-4">
                A <strong className="text-green-400">jardinagem é a arte de transformar e 
                cuidar dos espaços verdes</strong>, garantindo a beleza e a saúde de jardins, parques
                e áreas externas.
              </p>
              <p className="text-white/90 text-base md:text-lg leading-relaxed">
                Nosso serviço vai além de simplesmente plantar e podar; nós revitalizamos seus espaços verdes,
                removendo ervas daninhas, adubando, e criando paisagens
                que valorizam o ambiente, evidenciando a vitalidade e a
                harmonia natural de cada planta.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-wrap gap-4"
            >
              <Button
                size="lg"
                onClick={scrollToContact}
                className="bg-green-600 hover:bg-green-700 text-white shadow-xl hover:shadow-2xl transition-all"
              >
                <Phone className="w-5 h-5 mr-2" />
                Solicitar Orçamento
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => {
                  const element = document.getElementById("servicos");
                  if (element) element.scrollIntoView({ behavior: "smooth" });
                }}
                className="bg-secundary border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 backdrop-blur-sm"
              >
                Nossos Serviços
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2" />
        </div>
      </motion.div>
    </section>
  );
}
