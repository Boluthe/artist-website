import { X } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface ArtworkModalProps {
  isOpen: boolean;
  onClose: () => void;
  artwork: {
    title: string;
    medium: string;
    description: string;
    price?: string;
    image: string;
  } | null;
}

const ArtworkModal = ({ isOpen, onClose, artwork }: ArtworkModalProps) => {
  if (!artwork) return null;

  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent(`Hello, I'd like to order "${artwork.title}"`);
    const whatsappUrl = `https://wa.me/1234567890?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="font-serif text-3xl">{artwork.title}</DialogTitle>
        </DialogHeader>
        
        <div className="grid md:grid-cols-2 gap-6 p-6">
          <div className="bg-muted rounded-sm overflow-hidden">
            <img
              src={artwork.image}
              alt={artwork.title}
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="flex flex-col justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-4">{artwork.medium}</p>
              <p className="text-foreground leading-relaxed mb-6">{artwork.description}</p>
              {artwork.price && (
                <p className="text-2xl font-serif text-primary mb-6">{artwork.price}</p>
              )}
            </div>
            
            <Button
              onClick={handleWhatsAppOrder}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Order via WhatsApp
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ArtworkModal;
