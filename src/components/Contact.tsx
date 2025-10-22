"use client";

import { motion } from "motion/react";
import { MessageCircle, Phone, Mail, MapPin, Leaf } from "lucide-react";
import { Button } from "./ui/button";

export function Contact() {
  const whatsappNumber = "5535987042369";
  const whatsappMessage = "Olá! Gostaria de solicitar um orçamento para serviços de jardinagem.";
  const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section id="contato" className="py-20 px-4 bg-white dark:bg-gray-800">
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
              <div className="absolute inset-0 bg-green-500/20 rounded-full blur-3xl animate-pulse" />
              <MessageCircle className="w-64 h-64 text-green-600 dark:text-green-400 opacity-30" />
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
                Contate-nos
              </span>
              <h2 className="mt-4 mb-4 text-gray-900 dark:text-white">
                Fácil de entrar em contato conosco<span className="text-green-600 dark:text-green-400">.</span>
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-lg mb-8">
                Estamos prontos para atendê-lo. Entre em contato agora mesmo e solicite seu orçamento!
              </p>
            </div>

            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h3 className="text-gray-900 dark:text-white mb-1">Telefone</h3>
                  <p className="text-gray-600 dark:text-gray-300">(35) 9 8704-2369</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h3 className="text-gray-900 dark:text-white mb-1">Email</h3>
                  <p className="text-gray-600 dark:text-gray-300">contato@adaltonjardinagem.com.br</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h3 className="text-gray-900 dark:text-white mb-1">Localização</h3>
                  <p className="text-gray-600 dark:text-gray-300">Minas Gerais, Brasil</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl p-6 border-2 border-green-200 dark:border-green-800">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-green-600 dark:bg-green-700 rounded-full flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-gray-900 dark:text-white mb-1">WhatsApp</h3>
                  <p className="text-gray-600 dark:text-gray-300">(35) 9 8704-2369</p>
                </div>
              </div>
              <Button
                size="lg"
                className="w-full bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-800"
                onClick={() => window.open(whatsappUrl, '_blank')}
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Chame Agora
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
