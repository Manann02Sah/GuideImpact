import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, Heart } from "lucide-react";
import { Weapon } from "@/lib/data";

interface WeaponCardProps {
  weapon: Weapon;
}

export default function WeaponCard({ weapon }: WeaponCardProps) {
  return (
    <Link href={`/genshin/weapons/${weapon.slug}`} className="block h-full">
      <Card className="group h-full overflow-hidden transition-transform hover:scale-[1.02] hover:shadow-2xl cursor-pointer border-0 bg-gradient-to-br from-white/40 to-white/10 backdrop-blur-sm">
        {/* Image + Rarity */}
        <div className="relative grid grid-cols-1 lg:grid-cols-3 items-stretch gap-0">
          <div className="relative col-span-1 lg:col-span-1 bg-gradient-to-br from-muted/60 to-background/40 flex items-center justify-center p-4">
            <div className="relative w-full h-48 md:h-56 lg:h-40">
              <Image
                src={weapon.image}
                alt={`${weapon.name} image`}
                fill
                className="object-contain transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
              />
            </div>

            {/* Rarity ribbon */}
            <div className="absolute top-3 left-3 flex items-center gap-1 rounded-full bg-gradient-to-r from-yellow-400/90 to-yellow-600/95 px-3 py-1 shadow-md">
              {Array.from({ length: weapon.rarity }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-white text-white drop-shadow" />
              ))}
            </div>

            {/* Floating favorite */}
            <div className="absolute top-3 right-3">
              <Button variant="ghost" size="sm" aria-label={`favorite ${weapon.name}`} className="p-1">
                <Heart className="w-4 h-4 text-rose-500" />
              </Button>
            </div>
          </div>

          {/* Content */}
          <CardContent className="col-span-1 lg:col-span-2 p-4 md:p-5 flex flex-col justify-between">
            <div>
              <h3 className="text-lg md:text-xl font-semibold leading-tight mb-1 truncate">{weapon.name}</h3>
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{weapon.description ?? "No description available."}</p>

              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Badge variant="outline" className="text-xs py-1 px-2">
                  {weapon.type}
                </Badge>

                <Badge variant="secondary" className="text-xs py-1 px-2">
                  {weapon.subStat}
                </Badge>

                <div className="ml-1 flex items-center gap-1 text-xs text-muted-foreground">
                  <span className="font-medium">ATK</span>
                  <span className="font-semibold text-foreground">{weapon.baseAttack}</span>
                </div>

                {weapon.passive && (
                  <Badge className="text-xs py-1 px-2" title={weapon.passive}>
                    Passive
                  </Badge>
                )}
              </div>
            </div>

            <div className="mt-2 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {/* Small compact stats */}
                <div className="flex items-center gap-1 text-sm">
                  <Star className="w-4 h-4 text-yellow-500" />
                  <span className="text-sm font-medium">{weapon.rarity}★</span>
                </div>

                <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
                  <span>Base ATK</span>
                  <span className="font-semibold text-foreground">{weapon.baseAttack}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {/* CTA */}
                <Button size="sm">View</Button>
              </div>
            </div>
          </CardContent>
        </div>
      </Card>
    </Link>
  );
}
