interface ArtworkCardProps {
  id: string;
  title: string;
  medium: string;
  image: string;
  onClick: () => void;
}

const ArtworkCard = ({ title, medium, image, onClick }: ArtworkCardProps) => {
  return (
    <div
      onClick={onClick}
      className="group cursor-pointer overflow-hidden bg-card border border-border rounded-sm transition-all duration-300 hover:shadow-lg"
    >
      <div className="aspect-square overflow-hidden bg-muted">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <h3 className="font-serif text-xl mb-2 group-hover:text-primary transition-colors">{title}</h3>
        <p className="text-sm text-muted-foreground">{medium}</p>
      </div>
    </div>
  );
};

export default ArtworkCard;
