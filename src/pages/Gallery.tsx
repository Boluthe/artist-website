import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ArtworkCard from "@/components/ArtworkCard";
import ArtworkModal from "@/components/ArtworkModal";
import artworksData from "@/data/artworks.json";

const Gallery = () => {
  const [selectedArtwork, setSelectedArtwork] = useState<typeof artworksData[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleArtworkClick = (artwork: typeof artworksData[0]) => {
    setSelectedArtwork(artwork);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="container mx-auto px-4 pt-32 pb-20">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4">Gallery</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Browse through my collection of artworks. Click on any piece to view details and place an order.
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {artworksData.map((artwork) => (
            <ArtworkCard
              key={artwork.id}
              {...artwork}
              onClick={() => handleArtworkClick(artwork)}
            />
          ))}
        </div>
      </main>

      <ArtworkModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        artwork={selectedArtwork}
      />
      
      <Footer />
    </div>
  );
};

export default Gallery;
