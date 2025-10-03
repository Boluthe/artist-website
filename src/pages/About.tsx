import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-8">About the Artist</h1>
          
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div className="aspect-square rounded-sm overflow-hidden shadow-lg">
              <img
                src="/artist-photo.jpg"
                alt="Artist portrait"
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="flex flex-col justify-center">
              <h2 className="text-3xl font-serif font-bold mb-4 text-primary">Creative Vision</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                My artistic journey began over a decade ago, fueled by a passion for exploring the 
                intersection of traditional techniques and contemporary expression. Each brushstroke 
                is intentional, each color choice deliberate.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I believe art should evoke emotion, spark conversation, and bring beauty into everyday 
                life. Through my work, I aim to create pieces that resonate on a personal level with 
                each viewer.
              </p>
            </div>
          </div>
          
          <div className="prose prose-lg max-w-none">
            <h2 className="text-3xl font-serif font-bold mb-6">My Story</h2>
            
            <p className="text-muted-foreground leading-relaxed mb-6">
              Growing up surrounded by art and culture, I developed a deep appreciation for visual 
              storytelling from an early age. After formal training at prestigious art institutions, 
              I spent years refining my technique and developing my unique style.
            </p>
            
            <p className="text-muted-foreground leading-relaxed mb-6">
              My work has been featured in galleries across the country and in private collections 
              worldwide. Each piece represents a moment of inspiration, a feeling captured in time, 
              or a story waiting to be told.
            </p>
            
            <h3 className="text-2xl font-serif font-bold mb-4 mt-8">Artistic Philosophy</h3>
            
            <p className="text-muted-foreground leading-relaxed mb-6">
              I approach each canvas as a new opportunity to explore the relationship between color, 
              form, and emotion. My technique combines classical methods with modern sensibilities, 
              creating works that feel both timeless and contemporary.
            </p>
            
            <p className="text-muted-foreground leading-relaxed mb-8">
              Whether working with oils, acrylics, or mixed media, my goal remains the same: to 
              create art that moves people, that transforms spaces, and that brings joy and 
              contemplation into daily life.
            </p>
            
            <div className="bg-secondary p-8 rounded-sm border border-border">
              <h3 className="text-2xl font-serif font-bold mb-4">Commissions & Collaborations</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                I'm always excited to work on custom pieces and collaborate with clients to bring 
                their vision to life. Whether you're looking for a statement piece for your home or 
                a meaningful gift, I'd love to discuss your ideas.
              </p>
              <Button
                asChild
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <Link to="/contact">Get in Touch</Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default About;
