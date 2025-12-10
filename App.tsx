import React, { useState, useEffect } from 'react';
import { 
  MessageCircle, 
  Phone, 
  Mail, 
  Instagram, 
  UserPlus, 
  CheckCircle2
} from 'lucide-react';
import ActionButton from './components/ActionButton';
import HighlightCard from './components/HighlightCard';

// Image constants
const BG_IMAGE = "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2068&auto=format&fit=crop"; // Dental clinic/Modern office dark

// CORREÇÃO: Ao usar a pasta 'public', a referência deve ser absoluta (começando com /).
// O servidor de desenvolvimento servirá os arquivos de 'public' na raiz.
const PROFILE_IMAGE = "/perfil.png"; 

const App: React.FC = () => {
  const [loaded, setLoaded] = useState(false);
  const [vCardDownloaded, setVCardDownloaded] = useState(false);

  useEffect(() => {
    // Trigger entry animations
    setTimeout(() => setLoaded(true), 100);
  }, []);

  const handleDownloadVCard = () => {
    // Simulating vCard download logic
    const vCardData = `BEGIN:VCARD
VERSION:3.0
FN:Dra. Lauane Mendonça
N:Mendonça;Lauane;;Dra.;
ORG:Cirurgiã Dentista
TITLE:Odonto e Estética
TEL;TYPE=CELL:+553798553414
EMAIL:contato@dralauane.com
URL:https://www.instagram.com/lauanee_mendonca/
NOTE:Transformando sorrisos com naturalidade. CRO 76069. Atendimento personalizado.
END:VCARD`;

    const blob = new Blob([vCardData], { type: 'text/vcard' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Dra_Lauane_Mendonca.vcf');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    setVCardDownloaded(true);
    setTimeout(() => setVCardDownloaded(false), 3000);
  };

  return (
    <div className="relative min-h-screen w-full flex justify-center overflow-hidden bg-black font-sans text-white">
      
      {/* Background Image with Overlay */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-black/60 z-10" /> {/* Dark Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat blur-sm scale-105"
          style={{ backgroundImage: `url(${BG_IMAGE})` }}
        />
      </div>

      {/* Main Container */}
      <main className={`relative z-20 w-full max-w-md min-h-screen backdrop-blur-sm flex flex-col items-center pt-12 pb-8 px-6 transition-opacity duration-1000 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
        
        {/* Glass Card Container */}
        <div className="w-full bg-black/30 backdrop-blur-xl border border-white/10 rounded-[32px] p-6 shadow-2xl animate-fade-in ring-1 ring-white/5">
          
          {/* Header / Profile Section */}
          <div className="flex flex-col items-center text-center mb-8">
            <div className="relative mb-4 group">
              <div className="absolute -inset-1 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
              <div className="relative w-28 h-28 rounded-full p-[3px] bg-gradient-to-br from-gold-400 to-gold-600">
                <img 
                  src={PROFILE_IMAGE} 
                  alt="Dra. Lauane Mendonça" 
                  className="w-full h-full rounded-full object-cover border-2 border-black/50"
                  onError={(e) => {
                    // Fallback visual caso a imagem não carregue ou caminho esteja errado
                    console.warn("Imagem de perfil não carregou. Verifique se 'perfil.png' está na pasta public.");
                    e.currentTarget.src = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop";
                  }}
                />
              </div>
            </div>
            
            <h1 className="text-2xl font-bold text-white mb-1 tracking-wide">
              Dra. Lauane Mendonça
            </h1>
            
            <div className="flex flex-col items-center gap-1 mb-3">
              <h2 className="text-gold-500 font-medium text-sm uppercase tracking-wider">
                Cirurgiã Dentista
              </h2>
              <span className="text-[10px] text-gray-400 font-mono tracking-widest border border-white/10 px-2 py-0.5 rounded-full">
                CRO: 76069
              </span>
            </div>

            <div className="space-y-1">
              <p className="text-white/90 text-sm font-medium">
                ⚕️ Odonto • Estética • Saúde
              </p>
              <p className="text-gray-300 text-sm font-light max-w-[280px] leading-relaxed italic">
                "Transformando sorrisos com naturalidade ✨"
              </p>
            </div>
          </div>

          {/* Action Grid */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <ActionButton 
              icon={MessageCircle} 
              label="WhatsApp" 
              href="https://wa.me/553798553414?text=Ol%c3%a1,+Dra.+Lauane!+Gostaria+de+agendar+uma+consulta." 
              delay={100} 
            />
            {/* Trocamos Localização por Ligar Agora */}
            <ActionButton 
              icon={Phone} 
              label="Ligar Agora" 
              href="tel:+553798553414" 
              delay={200} 
            />
            <ActionButton 
              icon={Mail} 
              label="E-mail" 
              href="mailto:lauaneodontologia@gmail.com" 
              delay={300} 
            />
            {/* Trocamos Site por Instagram/Portfólio */}
            <ActionButton 
              icon={Instagram} 
              label="Portfólio" 
              href="https://www.instagram.com/lauanee_mendonca/" 
              delay={400} 
            />
          </div>

          {/* Featured CTA Button (Save Contact) */}
          <button 
            onClick={handleDownloadVCard}
            className="w-full group relative overflow-hidden bg-gold-500 hover:bg-gold-400 text-black font-bold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-gold-500/20 mb-2 flex items-center justify-center gap-3"
          >
            <div className="absolute inset-0 w-full h-full bg-white/20 -translate-x-full skew-x-12 group-hover:animate-[shimmer_1.5s_infinite]"></div>
            {vCardDownloaded ? (
              <>
                <CheckCircle2 size={20} />
                <span>SALVO COM SUCESSO</span>
              </>
            ) : (
              <>
                <UserPlus size={20} />
                <span>SALVAR NA AGENDA</span>
              </>
            )}
          </button>
          
          <p className="text-[10px] text-center text-gray-500 mb-6">
            Adicione aos seus contatos instantaneamente
          </p>

          {/* Featured Carousel/Card */}
          <div className="border-t border-white/10 pt-2">
            <h3 className="text-center text-gold-500 text-xs font-semibold tracking-widest uppercase mb-1">
              Procedimentos
            </h3>
            <HighlightCard 
              title="Aplicação de Botox"
              subtitle="Rejuvenescimento facial, prevenção de rugas e tratamento terapêutico."
              imageUrl="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070&auto=format&fit=crop"
              actionText="Agendar Avaliação"
              actionHref="https://wa.me/553798553414?text=Ol%c3%a1,+Dra.+Lauane!+Gostaria+de+saber+mais+sobre+a+aplica%c3%a7%c3%a3o+de+Botox."
            />
          </div>

        </div>

        {/* Footer */}
        <footer className="mt-8 flex flex-col items-center gap-4 animate-fade-in" style={{ animationDelay: '800ms' }}>
          <div className="flex items-center gap-6">
            <a 
              href="https://www.instagram.com/lauanee_mendonca/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-gold-500 transition-colors transform hover:scale-110"
            >
              <Instagram size={24} />
            </a>
          </div>
          <p className="text-[10px] text-gray-600 font-light">
            © {new Date().getFullYear()} Dra. Lauane Mendonça. Todos os direitos reservados.
          </p>
        </footer>

      </main>
    </div>
  );
};

export default App;