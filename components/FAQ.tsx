import React, { useState } from 'react';
import Section from './Section';

const FaqItem = ({ question, answer }: { question: string, answer: string }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b">
            <button onClick={() => setIsOpen(!isOpen)} className="w-full text-left py-4 flex justify-between items-center focus:outline-none group">
                <span className="text-lg font-medium text-dark group-hover:text-primary transition-colors">{question}</span>
                <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                   <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </span>
            </button>
             <div className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="overflow-hidden">
                    <p className="pb-4 text-gray-600">{answer}</p>
                </div>
            </div>
        </div>
    )
}

const FAQ: React.FC = () => {
    const faqs = [
        { question: "O que é o Transtorno do Espectro Autista (TEA)?", answer: "O TEA é um distúrbio do neurodesenvolvimento que afeta a comunicação, interação social e o comportamento. Cada indivíduo no espectro é único, com diferentes níveis de necessidade de suporte." },
        { question: "Quais são os primeiros sinais do autismo?", answer: "Alguns sinais precoces podem incluir dificuldade de contato visual, atraso na fala, interesses restritos e comportamentos repetitivos. Um diagnóstico profissional é essencial." },
        { question: "Como funciona a Terapia ABA?", answer: "A Terapia ABA foca em entender e modificar comportamentos através de reforço positivo. O objetivo é ensinar novas habilidades e reduzir comportamentos desafiadores, promovendo a independência." },
        { question: "Meu filho precisa de outras terapias além da ABA?", answer: "Muitas vezes, uma abordagem multidisciplinar é mais eficaz. Terapias como fonoaudiologia e terapia ocupacional podem ser recomendadas em conjunto com a ABA para um desenvolvimento mais completo." },
    ];
    return (
        <Section id="faq" className="bg-light">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-dark">Perguntas Frequentes</h2>
                <p className="text-lg text-gray-600 mt-4 max-w-3xl mx-auto">Tirando suas dúvidas sobre o TEA e nossas abordagens.</p>
            </div>
            <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md">
                {faqs.map((faq, index) => <FaqItem key={index} {...faq} />)}
            </div>
        </Section>
    );
};

export default FAQ;
