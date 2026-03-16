import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';
import { ChevronRight, Phone, Mail, MapPin, Menu, X, ArrowRight, CheckCircle2, ShieldCheck, Wrench, Building2, Users } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const IMAGES = {
  hero1: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop", // Elevator interior
  hero2: "https://images.unsplash.com/photo-1541888014749-31ce71295286?q=80&w=2070&auto=format&fit=crop", // Modern building
  hero3: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop", // Elevator buttons
  installation: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop", // Construction
  maintenance: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070&auto=format&fit=crop", // Technician
  modernization: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop", // Modern architecture
  about: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2071&auto=format&fit=crop", // Architecture detail
  catAscenseur: "https://images.unsplash.com/photo-1521111166373-1f190013532c?q=80&w=2070&auto=format&fit=crop",
  catMonteCharge: "https://images.unsplash.com/photo-1587293852726-70cdb56c2836?q=80&w=2070&auto=format&fit=crop",
  catMonteVoiture: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=2070&auto=format&fit=crop",
  catEscalier: "https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop",
  catPorteGarage: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=2070&auto=format&fit=crop",
  galAscenseur1: "https://images.unsplash.com/photo-1521111166373-1f190013532c?q=80&w=2070&auto=format&fit=crop",
  galAscenseur2: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop",
  galAscenseur3: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop",
  galMaintenance1: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070&auto=format&fit=crop",
  galMaintenance2: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop",
  galMaintenance3: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069&auto=format&fit=crop"
};

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Galerie', href: '#galerie' },
    { name: 'À Propos', href: '#about' },
    { name: 'Références', href: '#clients' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0 flex items-center">
            <a href="#" className={`text-3xl font-bold tracking-tighter ${isScrolled ? 'text-blue-900' : 'text-white'}`}>
              LIFTIA<span className="text-blue-500">.</span>
            </a>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className={`text-sm font-medium uppercase tracking-wider transition-colors hover:text-blue-500 ${isScrolled ? 'text-gray-800' : 'text-gray-200'}`}
              >
                {link.name}
              </a>
            ))}
            <a href="#contact" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-sm font-medium transition-colors">
              Devis Gratuit
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`${isScrolled ? 'text-gray-900' : 'text-white'}`}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="px-4 pt-2 pb-6 space-y-1 shadow-lg">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-3 text-base font-medium text-gray-800 hover:text-blue-600 hover:bg-gray-50 border-b border-gray-100"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#contact" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="block w-full text-center mt-4 bg-blue-600 text-white px-6 py-3 rounded-sm font-medium"
              >
                Devis Gratuit
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Hero() {
  const slides = [
    {
      image: IMAGES.hero1,
      title: "L'Engagement LIFTIA",
      subtitle: "Votre partenaire SAV Ascenseurs & Mobilité. Sécurité, performance et pérennité de vos équipements."
    },
    {
      image: IMAGES.hero2,
      title: "Entretien & Dépannage",
      subtitle: "Maintenance préventive et corrective, interventions rapides et disponibilité permanente pour garantir la continuité de service."
    },
    {
      image: IMAGES.hero3,
      title: "Moderniser & Valoriser",
      subtitle: "Avec LIFTIA, votre ascenseur devient bien plus qu'un équipement : il devient une véritable valeur ajoutée pour votre bâtiment."
    }
  ];

  return (
    <section id="home" className="relative h-screen min-h-[600px] bg-gray-900">
      <Swiper
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        speed={1000}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        className="h-full w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index} className="relative h-full w-full overflow-hidden bg-gray-900">
            <div className="absolute inset-0 bg-black/60 z-10" />
            <motion.img 
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 10 }}
              src={slide.image} 
              alt="Elevator" 
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="relative z-20 h-full flex items-center justify-center text-center px-4 sm:px-6 lg:px-8 mt-10">
              <div className="max-w-4xl mx-auto">
                <motion.h1 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight leading-tight"
                >
                  {slide.title}
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-200 mb-10 max-w-3xl mx-auto font-light leading-relaxed"
                >
                  {slide.subtitle}
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                  <a href="#services" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-sm font-semibold text-lg transition-all flex items-center justify-center gap-2">
                    Découvrir nos services <ArrowRight size={20} />
                  </a>
                  <a href="#contact" className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-sm font-semibold text-lg transition-all flex items-center justify-center">
                    Nous contacter
                  </a>
                </motion.div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

function Services() {
  const services = [
    {
      icon: <Wrench size={40} className="text-blue-600" />,
      title: "Entretien & Dépannage",
      description: "Maintenance préventive et corrective, interventions rapides et efficaces avec une disponibilité permanente (Astreinte 24h/24 - 7j/7).",
      image: IMAGES.maintenance
    },
    {
      icon: <ShieldCheck size={40} className="text-blue-600" />,
      title: "Travaux & Modernisation",
      description: "Optimisation des performances, mise en conformité réglementaire, amélioration du confort et réduction des consommations énergétiques.",
      image: IMAGES.modernization
    },
    {
      icon: <Building2 size={40} className="text-blue-600" />,
      title: "Installations & Expertise",
      description: "Import, vente et installation d'ascenseurs, monte-charges, escaliers-mécaniques. Audit, diagnostic et contrôle réglementaire périodique.",
      image: IMAGES.installation
    }
  ];

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-blue-600 font-semibold tracking-wider uppercase text-sm"
          >
            Notre Expertise
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-gray-900 mt-2 mb-4"
          >
            Des solutions complètes pour votre mobilité verticale
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-600"
          >
            LIFTIA vous accompagne à chaque étape du cycle de vie de votre ascenseur, de l'installation initiale à la modernisation.
          </motion.p>
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div 
              key={index}
              variants={fadeInUp}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group"
            >
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-blue-900/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 relative">
                <div className="absolute -top-10 right-8 bg-white p-4 rounded-full shadow-lg">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 mt-2">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <a href="#contact" className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-800 transition-colors">
                  En savoir plus <ChevronRight size={20} className="ml-1" />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Gallery() {
  const [filter, setFilter] = useState('Tous');
  const filters = ['Tous', 'Ascenseurs', 'Maintenance'];
  
  const galleryImages = [
    { id: 1, category: 'Ascenseurs', url: IMAGES.galAscenseur1, title: 'Portes Modernes' },
    { id: 2, category: 'Maintenance', url: IMAGES.galMaintenance1, title: 'Intervention Technique' },
    { id: 3, category: 'Ascenseurs', url: IMAGES.galAscenseur2, title: 'Panneau de Commande' },
    { id: 4, category: 'Maintenance', url: IMAGES.galMaintenance2, title: 'Installation' },
    { id: 5, category: 'Ascenseurs', url: IMAGES.galAscenseur3, title: 'Cabine Intérieure' },
    { id: 6, category: 'Maintenance', url: IMAGES.galMaintenance3, title: 'Contrôle Électrique' },
  ];

  const filteredImages = filter === 'Tous' ? galleryImages : galleryImages.filter(img => img.category === filter);

  return (
    <section id="galerie" className="py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-blue-500 font-semibold tracking-wider uppercase text-sm"
          >
            Notre Galerie
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-white mt-2 mb-4"
          >
            Ascenseurs & Maintenance en action
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-400"
          >
            Découvrez notre expertise à travers nos réalisations et nos interventions sur le terrain.
          </motion.p>
        </div>

        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${filter === f ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700 shadow-sm'}`}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredImages.map((img) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={img.id}
                className="relative h-72 rounded-xl overflow-hidden group shadow-md"
              >
                <div className="absolute inset-0 bg-blue-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center backdrop-blur-sm">
                  <span className="text-white font-bold text-xl tracking-wider transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{img.title}</span>
                </div>
                <img 
                  src={img.url} 
                  alt={img.title} 
                  className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src={IMAGES.about} 
                alt="LIFTIA Expertise" 
                className="w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-8 left-8 text-white">
                <div className="text-5xl font-bold mb-1">15+</div>
                <div className="text-lg font-medium opacity-90">Années d'expérience</div>
              </div>
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-blue-50 rounded-full -z-10" />
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-gray-100 rounded-full -z-10" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <span className="text-blue-600 font-semibold tracking-wider uppercase text-sm">Valeurs SAV : Réactivité – Conseil – Qualité</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-6">
              La continuité et la fiabilité de vos installations
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Chez LIFTIA, nous mettons notre savoir-faire technique au service de la sécurité, de la performance et de la pérennité de vos équipements. Grâce à une organisation rigoureuse et des équipes qualifiées, nous vous garantissons des équipements fiables et conformes.
            </p>
            
            <div className="space-y-4 mb-8">
              {[
                "Ascenseurs, Monte-charges, Monte-voitures, Escalier-mécanique",
                "Service Administratif dédié avec interlocuteur unique",
                "Chantier encadré, transparent et maîtrisé",
                "Astreinte 24h/24 – 7j/7 pour votre tranquillité"
              ].map((item, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircle2 className="text-blue-600 mt-1 mr-3 flex-shrink-0" size={20} />
                  <span className="text-gray-700 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <a href="#contact" className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-sm font-semibold transition-colors inline-block">
              Demander une consultation
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Certifications() {
  const certs = [
    { name: "ISO 9001", desc: "Management de la qualité" },
    { name: "ISO 14001", desc: "Management environnemental" },
    { name: "ISO 45001", desc: "Santé et sécurité au travail" },
    { name: "CE", desc: "Conformité Européenne" }
  ];

  return (
    <section className="py-16 bg-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-4">Nos Certifications</h2>
          <p className="text-blue-200 max-w-2xl mx-auto">La garantie d'un service irréprochable et conforme aux normes les plus strictes de l'industrie.</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {certs.map((cert, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 border border-blue-700/50 rounded-lg bg-blue-800/30 backdrop-blur-sm hover:bg-blue-800/50 transition-colors"
            >
              <div className="text-2xl font-bold text-blue-400 mb-2">{cert.name}</div>
              <div className="text-sm text-blue-100">{cert.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Clients() {
  const clients = [
    { name: "Groupe Immobilier Horizon", type: "Résidentiel" },
    { name: "Tour d'Affaires Zenith", type: "Tertiaire" },
    { name: "Hôpital Central", type: "Santé" },
    { name: "Centre Commercial Les Galeries", type: "Retail" },
    { name: "Hôtel Le Prestige ****", type: "Hôtellerie" },
    { name: "Résidence Les Pins", type: "Résidentiel" }
  ];

  return (
    <section id="clients" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-600 font-semibold tracking-wider uppercase text-sm">Références</span>
          <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">Ils nous font confiance</h2>
          <p className="text-lg text-gray-600">
            Des centaines de clients à travers le pays s'en remettent à LIFTIA pour la gestion de leurs ascenseurs.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {clients.map((client, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center hover:shadow-md transition-shadow group"
            >
              <Users className="text-gray-300 group-hover:text-blue-500 mb-4 transition-colors" size={32} />
              <h4 className="font-bold text-gray-900 mb-1">{client.name}</h4>
              <span className="text-sm text-gray-500">{client.type}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-600 font-semibold tracking-wider uppercase text-sm">Contact</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-6">Prêt à élever votre projet ?</h2>
            <p className="text-lg text-gray-600 mb-10">
              Contactez-nous dès aujourd'hui pour un devis gratuit ou pour toute demande d'intervention. Notre équipe vous répondra dans les plus brefs délais.
            </p>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="bg-blue-50 p-4 rounded-full mr-6">
                  <Phone className="text-blue-600" size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-1">Téléphone</h4>
                  <p className="text-gray-600">+212 6 00 67 47 48</p>
                  <p className="text-gray-600">+212 7 03 03 06 63</p>
                  <p className="text-sm text-gray-500 mt-1">Astreinte 24h/24 – 7j/7</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-blue-50 p-4 rounded-full mr-6">
                  <Mail className="text-blue-600" size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-1">Email</h4>
                  <p className="text-gray-600">liftia.ascenseur@outlook.com</p>
                  <p className="text-sm text-gray-500 mt-1">Direction : MR. Abderrahim OUARDI</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-blue-50 p-4 rounded-full mr-6">
                  <MapPin className="text-blue-600" size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-1">Siège Social</h4>
                  <p className="text-gray-600">77, Rue Mohamed Smiha<br/>8ème étage<br/>Casablanca - Maroc</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gray-50 p-10 rounded-2xl shadow-sm border border-gray-100"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Envoyez-nous un message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Nom complet</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-shadow outline-none"
                  placeholder="Jean Dupont"
                  required
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-shadow outline-none"
                    placeholder="jean@exemple.com"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-shadow outline-none"
                    placeholder="+33 6 00 00 00 00"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea 
                  id="message" 
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-shadow outline-none resize-none"
                  placeholder="Décrivez votre besoin..."
                  required
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-lg transition-colors flex justify-center items-center gap-2"
              >
                Envoyer le message <ArrowRight size={20} />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <a href="#" className="text-3xl font-bold tracking-tighter text-white mb-4 inline-block">
              LIFTIA<span className="text-blue-500">.</span>
            </a>
            <p className="text-gray-400 max-w-md mt-4">
              Votre partenaire de confiance pour l'installation, la maintenance et la modernisation d'ascenseurs. Sécurité, fiabilité et innovation.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Services</h4>
            <ul className="space-y-2">
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Entretien & Dépannage</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Travaux & Modernisation</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Installations & Expertise</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Audit & Diagnostic</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Entreprise</h4>
            <ul className="space-y-2">
              <li><span className="text-gray-400">ICE : 003821510000070</span></li>
              <li><span className="text-gray-400">CNSS : 6525336</span></li>
              <li><span className="text-gray-400">RC : 701157</span></li>
              <li><span className="text-gray-400">IF : 68749620</span></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} LIFTIA SARL AU. Tous droits réservés.</p>
          <div className="mt-4 md:mt-0">
            <p className="text-sm text-gray-500">Votre SAV Ascenseurs & Mobilité.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="font-sans text-gray-900 antialiased selection:bg-blue-500 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <About />
        <Certifications />
        <Clients />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
