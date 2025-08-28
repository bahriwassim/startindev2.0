import { Link } from "wouter";
import { Rocket, Hotel, ShoppingCart, Music, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-gradient pt-24 pb-16 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center fade-in">
            <div className="mb-8">
              <div className="w-32 h-32 mx-auto bg-white/15 backdrop-blur-sm rounded-3xl flex items-center justify-center mb-6 shadow-2xl border border-white/20">
                <svg viewBox="0 0 24 24" className="w-16 h-16 fill-current">
                  <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0L19.2 12l-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/>
                </svg>
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-white drop-shadow-lg" data-testid="hero-title">
              StartInDev Groupe
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed text-white/95 drop-shadow-md" data-testid="hero-subtitle">
              Des solutions digitales sur mesure pour vos univers
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://startindev.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-primary border-2 border-white rounded-2xl px-8 py-4 text-lg font-bold inline-flex items-center justify-center transition-all duration-300 hover:bg-accent hover:text-white hover:border-accent hover:shadow-2xl hover:-translate-y-1 hover:scale-105"
                data-testid="hero-cta-button"
              >
                <Rocket className="mr-2" size={20} />
                Découvrir nos services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="services-title">
              Nos domaines d'expertise
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="services-subtitle">
              Découvrez nos solutions spécialisées pour chaque secteur d'activité
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Hospitality Card */}
            <div className="bg-card/80 backdrop-blur-sm rounded-3xl overflow-hidden shadow-xl card-hover fade-in stagger-1 border border-border/50" data-testid="card-hospitality">
              <img
                src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400"
                alt="Luxury hotel interior with elegant lobby"
                className="w-full h-64 object-cover"
              />
              <div className="p-8">
                <div className="flex items-center mb-4">
                  <Hotel className="text-2xl text-primary mr-3" size={28} />
                  <h3 className="text-2xl font-bold text-foreground">Hospitality</h3>
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed" data-testid="hospitality-description">
                  Boostez vos réservations directes et réduisez vos coûts OTA
                </p>
                <a
                  href="https://startindev.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center"
                  data-testid="button-hospitality"
                >
                  <ArrowRight className="mr-2" size={16} />
                  Découvrir
                </a>
              </div>
            </div>

            {/* E-Commerce Card */}
            <div className="bg-card/80 backdrop-blur-sm rounded-3xl overflow-hidden shadow-xl card-hover fade-in stagger-2 border border-border/50" data-testid="card-ecommerce">
              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400"
                alt="Modern e-commerce interface with shopping experience"
                className="w-full h-64 object-cover"
              />
              <div className="p-8">
                <div className="flex items-center mb-4">
                  <ShoppingCart className="text-2xl text-secondary mr-3" size={28} />
                  <h3 className="text-2xl font-bold text-foreground">E-Commerce</h3>
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed" data-testid="ecommerce-description">
                  Créez une expérience e-commerce qui convertit
                </p>
                <Link href="/ecommerce">
                  <Button className="btn-primary inline-flex items-center" data-testid="button-ecommerce">
                    <ArrowRight className="mr-2" size={16} />
                    Explorer
                  </Button>
                </Link>
              </div>
            </div>

            {/* Entertainment Card */}
            <div className="bg-card/80 backdrop-blur-sm rounded-3xl overflow-hidden shadow-xl card-hover fade-in stagger-3 border border-border/50" data-testid="card-entertainment">
              <img
                src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400"
                alt="Concert festival with crowd and stage lighting"
                className="w-full h-64 object-cover"
              />
              <div className="p-8">
                <div className="flex items-center mb-4">
                  <Music className="text-2xl text-accent mr-3" size={28} />
                  <h3 className="text-2xl font-bold text-foreground">Entertainment</h3>
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed" data-testid="entertainment-description">
                  Des solutions digitales pour vos événements et expériences
                </p>
                <Link href="/entertainment">
                  <Button className="btn-primary inline-flex items-center" data-testid="button-entertainment">
                    <ArrowRight className="mr-2" size={16} />
                    Entrer
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
