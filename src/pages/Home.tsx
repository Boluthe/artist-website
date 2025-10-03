import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ArtworkCard from "@/components/ArtworkCard";
import ArtworkModal from "@/components/ArtworkModal";
import artworksData from "@/data/artworks.json";
import { useState } from "react";

const Home = () => {
  const [selectedArtwork, setSelectedArtwork] = useState<typeof artworksData[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const featuredArtworks = artworksData.filter(art => art.featured).slice(0, 3);
  const heroArtwork = featuredArtworks[0];

  const handleArtworkClick = (artwork: typeof artworksData[0]) => {
    setSelectedArtwork(artwork);
    setIsModalOpen(true);
  };

  const handleWhatsAppContact = () => {
    const message = encodeURIComponent("Hello, I'd like to inquire about your artworks");
    const whatsappUrl = `https://wa.me/2349154604723?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden mt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight">
                Where Art Meets <span className="text-primary">Emotion</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Discover a curated collection of contemporary artworks that speak to the soul. Each piece tells a unique story, waiting to become part of yours.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={handleWhatsAppContact}
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  Order via WhatsApp
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <Link to="/gallery">View Gallery</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-sm overflow-hidden shadow-2xl">
                <img
                  src={heroArtwork.image}
                  alt={heroArtwork.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground px-8 py-4 rounded-sm shadow-lg">
                <p className="font-serif text-2xl font-bold">Featured</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Snippet */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-serif font-bold mb-6">About the Artist</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              With over a decade of experience in contemporary art, I create pieces that bridge the gap between 
              traditional techniques and modern expression. Each artwork is a journey of color, form, and emotion, 
              designed to evoke feelings and spark conversations.
            </p>
            <Button
              asChild
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Link to="/about">
                Read More <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Artworks */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold mb-4">Featured Artworks</h2>
            <p className="text-muted-foreground">Explore some of my latest creations</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {featuredArtworks.map((artwork) => (
              <ArtworkCard
                key={artwork.id}
                {...artwork}
                onClick={() => handleArtworkClick(artwork)}
              />
            ))}
          </div>
          
          <div className="text-center">
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Link to="/gallery">View Full Gallery</Link>
            </Button>
          </div>
        </div>
      </section>

      <ArtworkModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        artwork={selectedArtwork}
      />
      
      <Footer />
    </div>
  );
};

export default Home;
