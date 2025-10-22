"use client";

import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";

// importa suas imagens locais
import Cliente_1 from "../assets/img/Cliente_1.jpg";
import Cliente_2 from "../assets/img/Cliente_2.jpg";
import Cliente_3 from "../assets/img/Cliente_3.jpg";
import Cliente_4 from "../assets/img/Cliente_4.jpg";
import Cliente_5 from "../assets/img/Cliente_5.jpg";
import Cliente_6 from "../assets/img/Cliente_6.jpg";
import Cliente_7 from "../assets/img/Cliente_7.jpg";


const projects = [
  { image: Cliente_1, title: "Jardim Residencial Premium" },
  { image: Cliente_2, title: "Jardim Residencial Premium" },
  { image: Cliente_3, title: "Jardim Residencial Premium" },
  { image: Cliente_4, title: "Jardim Residencial Premium" },
  { image: Cliente_5, title: "Jardim Residencial Premium" },
  { image: Cliente_6, title: "Jardim Residencial Premium" },
  { image: Cliente_7, title: "Jardim Residencial Premium" },
];

export function Gallery() {
  return (
    <section className="py-20 px-4 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-green-600 dark:text-green-400 uppercase tracking-wider">
            Nossa Galeria
          </span>
          <h2 className="mt-4 mb-4 text-gray-900 dark:text-white">
            Faça parte<span className="text-green-600 dark:text-green-400">.</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Veja alguns dos nossos melhores trabalhos e projetos realizados
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-5xl mx-auto"
        >
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {projects.map((project, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-2">
                    <div className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 aspect-[4/5]">
                      <ImageWithFallback
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="absolute bottom-0 left-0 right-0 p-6">
                          <p className="text-white text-lg">{project.title}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex" />
            <CarouselNext className="hidden md:flex" />
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
}
