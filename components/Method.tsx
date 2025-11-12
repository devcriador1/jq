import React from 'react';
import Section from './Section';

const Method: React.FC = () => {
    return (
        <Section id="method" className="bg-white">
            <div className="text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-dark">Nosso Método</h2>
                <p className="text-lg text-gray-600 mt-4 max-w-3xl mx-auto">
                    Nossa abordagem é centrada na criança, utilizando práticas baseadas em evidências para promover o desenvolvimento e a autonomia. Cada plano terapêutico é individualizado, construído a partir de uma avaliação detalhada e em constante colaboração com a família.
                </p>
            </div>
        </Section>
    );
};

export default Method;
