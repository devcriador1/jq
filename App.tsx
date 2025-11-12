import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Method from './components/Method';
import WhyABA from './components/WhyABA';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Team from './components/Team';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import { ChatBubbleIcon } from './components/icons';
import Signs from './components/Signs';
import AwarenessBanner from './components/AwarenessBanner';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import CTA from './components/CTA';

const App: React.FC = () => {
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [showChatTooltip, setShowChatTooltip] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (!isChatOpen) {
                setShowChatTooltip(true);
            }
        }, 5000); // Show tooltip after 5 seconds
        return () => clearTimeout(timer);
    }, [isChatOpen]);


    const handleNavigation = (sectionId: string) => {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setIsChatOpen(false); // Close chat on navigation
        } else {
            console.warn(`Section with id "${sectionId}" not found.`);
        }
    };
    
    const openChat = () => {
        setIsChatOpen(true);
        setShowChatTooltip(false);
    }

    return (
        <div className="bg-light font-sans text-dark">
            <Header />
            <main>
                <Hero />
                <About />
                <Method />
                <WhyABA />
                <Signs />
                <Services />
                <AwarenessBanner />
                <Testimonials />
                <Gallery />
                <Team />
                <Blog />
                <FAQ />
                <CTA />
                <Contact />
            </main>
            <Footer />

            <div className="fixed bottom-5 right-5 z-40 group">
                 {showChatTooltip && !isChatOpen && (
                    <div className="absolute bottom-full right-0 mb-2 w-max bg-dark text-light text-sm rounded-lg px-3 py-1.5 shadow-lg animate-fade-in whitespace-nowrap">
                        Tem alguma dúvida?
                        <div className="absolute right-4 -bottom-1 w-2 h-2 bg-dark transform rotate-45"></div>
                    </div>
                )}
                <button
                    onClick={openChat}
                    className="relative bg-secondary text-white p-4 rounded-full shadow-lg hover:bg-secondary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary transition-transform transform hover:scale-110"
                    aria-label="Abrir chat de atendimento inteligente"
                >
                    <span className="absolute inset-0 rounded-full bg-secondary animate-pulse-glow opacity-75"></span>
                    <ChatBubbleIcon className="relative w-8 h-8" />
                </button>
            </div>
            
            {isChatOpen && <Chatbot onClose={() => setIsChatOpen(false)} onNavigate={handleNavigation} />}
        </div>
    );
};

export default App;