import { Star, ShieldCheck, MapPin, Award } from "lucide-react";

export function TrustBar() {
  return (
    <section className="bg-surface border-y border-border py-8">
      <div className="container max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/5">
          
          <div className="flex flex-col items-center justify-center text-center px-4">
            <Star className="h-6 w-6 text-electric mb-3" />
            <span className="text-foreground font-heading font-bold text-sm tracking-wide">5-Star Rated</span>
            <span className="text-muted text-xs mt-1">Craftsmanship & Service</span>
          </div>

          <div className="flex flex-col items-center justify-center text-center px-4">
            <ShieldCheck className="h-6 w-6 text-electric mb-3" />
            <span className="text-foreground font-heading font-bold text-sm tracking-wide">Fully Covered</span>
            <span className="text-muted text-xs mt-1">Licensed, Bonded, Insured</span>
          </div>

          <div className="flex flex-col items-center justify-center text-center px-4">
            <MapPin className="h-6 w-6 text-electric mb-3" />
            <span className="text-foreground font-heading font-bold text-sm tracking-wide">Locally Owned</span>
            <span className="text-muted text-xs mt-1">Serving the Wabash Valley</span>
          </div>

          <div className="flex flex-col items-center justify-center text-center px-4">
            <Award className="h-6 w-6 text-electric mb-3" />
            <span className="text-foreground font-heading font-bold text-sm tracking-wide">A+ BBB Rating</span>
            <span className="text-muted text-xs mt-1">Uncompromising Integrity</span>
          </div>

        </div>
      </div>
    </section>
  );
}