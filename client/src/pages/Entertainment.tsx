import { Play, Lightbulb, Settings, Heart, Globe, Video, Ticket, CircuitBoard, UserPlus, QrCode, BarChart3, Share, Check } from "lucide-react";

export default function Entertainment() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 text-white overflow-hidden">
        {/* Background image with overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080"
            alt="Concert stage with dramatic lighting and crowd"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl fade-in">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight" data-testid="entertainment-hero-title">
              Le digital au service de vos événements
            </h1>
            <p className="text-xl md:text-2xl mb-8 leading-relaxed opacity-90" data-testid="entertainment-hero-subtitle">
              Créez des expériences inoubliables avec nos solutions technologiques innovantes
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://startindev.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary px-8 py-4 text-lg inline-flex items-center justify-center"
                data-testid="entertainment-hero-cta"
              >
                <Play className="mr-2" size={20} />
                Découvrir nos solutions
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="approach-title">
              Notre approche événementielle
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center fade-in stagger-1" data-testid="pillar-creativity">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Lightbulb className="text-2xl text-primary" size={28} />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">Créativité</h3>
              <p className="text-muted-foreground">Des concepts innovants pour marquer les esprits</p>
            </div>
            
            <div className="text-center fade-in stagger-2" data-testid="pillar-technology">
              <div className="bg-secondary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Settings className="text-2xl text-secondary" size={28} />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">Technologie</h3>
              <p className="text-muted-foreground">Solutions techniques de pointe pour vos événements</p>
            </div>
            
            <div className="text-center fade-in stagger-3" data-testid="pillar-experience">
              <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="text-2xl text-accent" size={28} />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">Expérience</h3>
              <p className="text-muted-foreground">Moments inoubliables pour votre audience</p>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="solutions-title">
              Nos solutions événementielles
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border card-hover" data-testid="solution-websites">
              <div className="flex items-center mb-4">
                <Globe className="text-2xl text-primary mr-3" size={28} />
                <h3 className="text-xl font-bold text-foreground">Sites événementiels</h3>
              </div>
              <p className="text-muted-foreground mb-4">Plateformes complètes avec billetterie et programme interactif</p>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li className="flex items-center"><Check className="text-primary mr-2" size={16} />Design sur mesure</li>
                <li className="flex items-center"><Check className="text-primary mr-2" size={16} />Billetterie intégrée</li>
                <li className="flex items-center"><Check className="text-primary mr-2" size={16} />Programme interactif</li>
              </ul>
            </div>

            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border card-hover" data-testid="solution-streaming">
              <div className="flex items-center mb-4">
                <Video className="text-2xl text-secondary mr-3" size={28} />
                <h3 className="text-xl font-bold text-foreground">Streaming & Events hybrides</h3>
              </div>
              <p className="text-muted-foreground mb-4">Diffusion live professionnelle et événements mixtes</p>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li className="flex items-center"><Check className="text-secondary mr-2" size={16} />Streaming multi-plateforme</li>
                <li className="flex items-center"><Check className="text-secondary mr-2" size={16} />Interaction temps réel</li>
                <li className="flex items-center"><Check className="text-secondary mr-2" size={16} />Qualité broadcast</li>
              </ul>
            </div>

            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border card-hover" data-testid="solution-ticketing">
              <div className="flex items-center mb-4">
                <Ticket className="text-2xl text-accent mr-3" size={28} />
                <h3 className="text-xl font-bold text-foreground">Gestion billetterie</h3>
              </div>
              <p className="text-muted-foreground mb-4">Système complet de vente et de gestion des billets</p>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li className="flex items-center"><Check className="text-accent mr-2" size={16} />Paiements sécurisés</li>
                <li className="flex items-center"><Check className="text-accent mr-2" size={16} />E-billets et QR codes</li>
                <li className="flex items-center"><Check className="text-accent mr-2" size={16} />Gestion des accès</li>
              </ul>
            </div>

            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border card-hover" data-testid="solution-arvr">
              <div className="flex items-center mb-4">
                <CircuitBoard className="text-2xl text-destructive mr-3" size={28} />
                <h3 className="text-xl font-bold text-foreground">Expériences AR/VR</h3>
              </div>
              <p className="text-muted-foreground mb-4">Technologies immersives pour des événements uniques</p>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li className="flex items-center"><Check className="text-destructive mr-2" size={16} />Réalité augmentée</li>
                <li className="flex items-center"><Check className="text-destructive mr-2" size={16} />Visites virtuelles</li>
                <li className="flex items-center"><Check className="text-destructive mr-2" size={16} />Expériences 360°</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-24 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="features-title">
              Fonctionnalités essentielles
            </h2>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center" data-testid="feature-registration">
              <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <UserPlus className="text-primary" size={24} />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Inscription en ligne</h4>
              <p className="text-sm text-muted-foreground">Gestion complète des participants</p>
            </div>
            
            <div className="text-center" data-testid="feature-qrcode">
              <div className="bg-secondary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <QrCode className="text-secondary" size={24} />
              </div>
              <h4 className="font-semibold text-foreground mb-2">QR Codes</h4>
              <p className="text-sm text-muted-foreground">Check-in rapide et sécurisé</p>
            </div>
            
            <div className="text-center" data-testid="feature-analytics">
              <div className="bg-accent/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="text-accent" size={24} />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Analytics temps réel</h4>
              <p className="text-sm text-muted-foreground">Statistiques et rapports</p>
            </div>
            
            <div className="text-center" data-testid="feature-social">
              <div className="bg-destructive/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Share className="text-destructive" size={24} />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Réseaux sociaux</h4>
              <p className="text-sm text-muted-foreground">Intégration sociale complète</p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="portfolio-title">
              Nos projets marquants
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card rounded-2xl overflow-hidden shadow-lg border border-border" data-testid="portfolio-gipsy">
              <img
                src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=300"
                alt="New Year party celebration with elegant atmosphere"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-lg font-bold text-foreground mb-2">Gipsy Soirée Nouvel An</h3>
                <p className="text-sm text-muted-foreground mb-4">Événement festif + billetterie en ligne</p>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Participants:</span>
                  <span className="text-primary font-semibold">800+</span>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-2xl overflow-hidden shadow-lg border border-border" data-testid="portfolio-garden">
              <img
                src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=300"
                alt="Outdoor garden party with elegant decoration"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-lg font-bold text-foreground mb-2">Garden Party</h3>
                <p className="text-sm text-muted-foreground mb-4">Événement en plein air + gestion invités</p>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Participants:</span>
                  <span className="text-secondary font-semibold">450+</span>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-2xl overflow-hidden shadow-lg border border-border" data-testid="portfolio-corporate">
              <img
                src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=300"
                alt="Corporate business event with networking"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-lg font-bold text-foreground mb-2">Événement Corporate</h3>
                <p className="text-sm text-muted-foreground mb-4">Gala de fin d'année + AR</p>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Participants:</span>
                  <span className="text-accent font-semibold">1,200+</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080"
            alt="Event venue with dramatic lighting"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/60"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6" data-testid="cta-title">
            Digitalisez vos événements avec StartInDev Groupe
          </h2>
          <p className="text-xl mb-8 opacity-90" data-testid="cta-subtitle">
            Créez des expériences exceptionnelles qui marquent les esprits
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://startindev.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary px-8 py-4 text-lg inline-flex items-center justify-center"
              data-testid="cta-button"
            >
              <Play className="mr-2" size={20} />
              Lancer mon événement
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
