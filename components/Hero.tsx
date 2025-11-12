import React from 'react';
import NeuralNetworkCanvas from './NeuralNetworkCanvas';

const Hero: React.FC = () => {
    return (
        <section id="hero" className="relative bg-light overflow-hidden min-h-screen flex items-center justify-center">
            <div className="relative z-10 text-center px-6">
                <h1 
                  className="text-4xl md:text-6xl font-bold text-dark leading-tight mb-4 animate-slide-in-up"
                  style={{ animationDelay: '0.1s', textShadow: '0px 2px 4px rgba(0,0,0,0.1)' }}
                >
                    Desvendando o Potencial de Cada Criança
                </h1>
                <p 
                  className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8 animate-slide-in-up" 
                  style={{ animationDelay: '0.2s' }}
                >
                    Apoio especializado e humanizado para crianças no espectro autista (TEA) e suas famílias.
                </p>
                <a 
                    href="#about" 
                    className="bg-accent text-white font-bold py-3 px-8 rounded-full hover:bg-amber-600 transition-transform transform hover:scale-105 duration-300 inline-block animate-slide-in-up shadow-lg" 
                    style={{ animationDelay: '0.3s' }}
                >
                    Conheça Nossa Abordagem
                </a>
            </div>
            <NeuralNetworkCanvas />
        </section>
    );
};

export default Hero;
