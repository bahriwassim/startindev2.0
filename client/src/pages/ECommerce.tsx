import { Rocket, Palette, Zap, TrendingUp, Code, Search, Users, Mail, Package, CreditCard, Globe, Link as LinkIcon, Check } from "lucide-react";

export default function ECommerce() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-gradient pt-24 pb-16 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="fade-in">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight" data-testid="ecommerce-hero-title">
                Votre boutique en ligne qui convertit
              </h1>
              <p className="text-xl mb-8 opacity-90 leading-relaxed" data-testid="ecommerce-hero-subtitle">
                Transformez vos visiteurs en clients avec une expérience e-commerce optimisée et performante
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://startindev.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary bg-white text-primary hover:bg-accent px-8 py-4 text-lg inline-flex items-center justify-center"
                  data-testid="ecommerce-hero-cta"
                >
                  <Rocket className="mr-2" size={20} />
                  Commencer maintenant
                </a>
              </div>
            </div>
            <div className="fade-in">
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
                alt="Modern e-commerce dashboard interface"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="pillars-title">
              Nos 3 piliers pour votre succès
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center fade-in stagger-1" data-testid="pillar-design">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Palette className="text-2xl text-primary" size={28} />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">Design sur mesure</h3>
              <p className="text-muted-foreground">Interface unique qui reflète votre identité de marque</p>
            </div>
            
            <div className="text-center fade-in stagger-2" data-testid="pillar-performance">
              <div className="bg-secondary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap className="text-2xl text-secondary" size={28} />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">Performance rapide</h3>
              <p className="text-muted-foreground">Sites optimisés pour une vitesse de chargement maximale</p>
            </div>
            
            <div className="text-center fade-in stagger-3" data-testid="pillar-conversion">
              <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="text-2xl text-accent" size={28} />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">Conversion optimisée</h3>
              <p className="text-muted-foreground">UX pensée pour maximiser vos ventes en ligne</p>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="solutions-title">
              Nos solutions e-commerce
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border card-hover" data-testid="solution-development">
              <div className="flex items-center mb-4">
                <Code className="text-2xl text-primary mr-3" size={28} />
                <h3 className="text-xl font-bold text-foreground">Développement sur mesure</h3>
              </div>
              <p className="text-muted-foreground mb-4">Shopify, WooCommerce, PrestaShop - Nous maîtrisons toutes les plateformes</p>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li className="flex items-center"><Check className="text-primary mr-2" size={16} />Configuration complète</li>
                <li className="flex items-center"><Check className="text-primary mr-2" size={16} />Thèmes personnalisés</li>
                <li className="flex items-center"><Check className="text-primary mr-2" size={16} />Modules spécialisés</li>
              </ul>
            </div>

            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border card-hover" data-testid="solution-seo">
              <div className="flex items-center mb-4">
                <Search className="text-2xl text-secondary mr-3" size={28} />
                <h3 className="text-xl font-bold text-foreground">SEO & Marketing digital</h3>
              </div>
              <p className="text-muted-foreground mb-4">Optimisation pour les moteurs de recherche et campagnes publicitaires</p>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li className="flex items-center"><Check className="text-secondary mr-2" size={16} />SEO technique et contenu</li>
                <li className="flex items-center"><Check className="text-secondary mr-2" size={16} />Google Ads & Facebook Ads</li>
                <li className="flex items-center"><Check className="text-secondary mr-2" size={16} />Analytics et tracking</li>
              </ul>
            </div>

            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border card-hover" data-testid="solution-ux">
              <div className="flex items-center mb-4">
                <Users className="text-2xl text-accent mr-3" size={28} />
                <h3 className="text-xl font-bold text-foreground">UX & Conversion</h3>
              </div>
              <p className="text-muted-foreground mb-4">Design centré utilisateur pour maximiser vos taux de conversion</p>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li className="flex items-center"><Check className="text-accent mr-2" size={16} />Audit UX complet</li>
                <li className="flex items-center"><Check className="text-accent mr-2" size={16} />A/B testing</li>
                <li className="flex items-center"><Check className="text-accent mr-2" size={16} />Optimisation du tunnel</li>
              </ul>
            </div>

            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border card-hover" data-testid="solution-automation">
              <div className="flex items-center mb-4">
                <Mail className="text-2xl text-destructive mr-3" size={28} />
                <h3 className="text-xl font-bold text-foreground">Automatisation marketing</h3>
              </div>
              <p className="text-muted-foreground mb-4">CRM, emailing et workflows automatisés pour fidéliser vos clients</p>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li className="flex items-center"><Check className="text-destructive mr-2" size={16} />Intégration CRM</li>
                <li className="flex items-center"><Check className="text-destructive mr-2" size={16} />Campagnes automatisées</li>
                <li className="flex items-center"><Check className="text-destructive mr-2" size={16} />Segmentation clients</li>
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
              Fonctionnalités clés
            </h2>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center" data-testid="feature-catalog">
              <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="text-primary" size={24} />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Gestion catalogue</h4>
              <p className="text-sm text-muted-foreground">Catalogue et stock en temps réel</p>
            </div>
            
            <div className="text-center" data-testid="feature-payments">
              <div className="bg-secondary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <CreditCard className="text-secondary" size={24} />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Paiements sécurisés</h4>
              <p className="text-sm text-muted-foreground">Toutes les méthodes de paiement</p>
            </div>
            
            <div className="text-center" data-testid="feature-multilang">
              <div className="bg-accent/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="text-accent" size={24} />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Multi-langue</h4>
              <p className="text-sm text-muted-foreground">Sites internationaux</p>
            </div>
            
            <div className="text-center" data-testid="feature-integrations">
              <div className="bg-destructive/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <LinkIcon className="text-destructive" size={24} />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Intégrations</h4>
              <p className="text-sm text-muted-foreground">Marketplaces et outils</p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="portfolio-title">
              Nos réussites clients
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card rounded-2xl overflow-hidden shadow-lg border border-border" data-testid="portfolio-fashion">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=300"
                alt="Fashion e-commerce website interface"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-lg font-bold text-foreground mb-2">Boutique Mode</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Conversion:</span>
                    <span className="text-primary font-semibold">+245%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Trafic:</span>
                    <span className="text-secondary font-semibold">+180%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">CA:</span>
                    <span className="text-accent font-semibold">+320%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-2xl overflow-hidden shadow-lg border border-border" data-testid="portfolio-tech">
              <img
                src="https://images.unsplash.com/photo-1498049794561-7780e7231661?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=300"
                alt="Electronics e-commerce website with tech products"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-lg font-bold text-foreground mb-2">Tech Store</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Conversion:</span>
                    <span className="text-primary font-semibold">+190%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Trafic:</span>
                    <span className="text-secondary font-semibold">+220%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">CA:</span>
                    <span className="text-accent font-semibold">+280%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-2xl overflow-hidden shadow-lg border border-border" data-testid="portfolio-artisan">
              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=300"
                alt="Artisan marketplace with handmade products"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-lg font-bold text-foreground mb-2">Marketplace Artisan</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Conversion:</span>
                    <span className="text-primary font-semibold">+300%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Trafic:</span>
                    <span className="text-secondary font-semibold">+250%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">CA:</span>
                    <span className="text-accent font-semibold">+400%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 hero-gradient text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6" data-testid="cta-title">
            Lancez votre e-commerce avec StartInDev Groupe
          </h2>
          <p className="text-xl mb-8 opacity-90" data-testid="cta-subtitle">
            Transformez votre vision en boutique en ligne performante
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://startindev.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary bg-white text-primary hover:bg-accent px-8 py-4 text-lg inline-flex items-center justify-center"
              data-testid="cta-button"
            >
              <Rocket className="mr-2" size={20} />
              Démarrer mon projet
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
