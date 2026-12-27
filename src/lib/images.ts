export interface PlaceholderImage {
  src: string;
  alt: string;
}
const dir = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/assets/images`;

export const properties = {
  villaCotedazur: {
    src: `${dir}/properties/villa-cotedazur.jpg`,
    alt: "Contemporary villa with infinity pool, French Riviera",
  },
  penthouseParis: {
    src: `${dir}/properties/penthouse-paris.jpg`,
    alt: "Designer living room in a Paris penthouse",
  },
  maisonDusk: {
    src: `${dir}/properties/maison-dusk.jpg`,
    alt: "Architect-designed poolside house lit at dusk",
  },
  facadeModerne: {
    src: `${dir}/properties/facade-moderne.jpg`,
    alt: "Modern facade with clean lines",
  },
  chambreSuite: {
    src: `${dir}/properties/chambre-suite.jpg`,
    alt: "Light-filled minimalist master suite",
  },
  cuisineIlot: {
    src: `${dir}/properties/cuisine-ilot.jpg`,
    alt: "Open kitchen with a marble island",
  },
  villaPiscine: {
    src: `${dir}/properties/villa-piscine.jpg`,
    alt: "Luxury villa with garden and private pool",
  },
  facadePierre: {
    src: `${dir}/properties/facade-pierre.jpg`,
    alt: "Timeless stone residence",
  },
  maisonVegetation: {
    src: `${dir}/properties/maison-vegetation.jpg`,
    alt: "Contemporary house surrounded by greenery",
  },
  villaNuit: {
    src: `${dir}/properties/villa-nuit.jpg`,
    alt: "Villa with a lit pool at nightfall",
  },
  architectureLignes: {
    src: `${dir}/properties/architecture-lignes.jpg`,
    alt: "Contemporary architecture with geometric lines",
  },
  maisonAngle: {
    src: `${dir}/properties/maison-angle.jpg`,
    alt: "Corner view of an architect-designed house",
  },
  interieurLumineux: {
    src: `${dir}/properties/interieur-lumineux.jpg`,
    alt: "Bright interior with a minimalist design",
  },
  salonCosy: {
    src: `${dir}/properties/salon-cosy.jpg`,
    alt: "Warm living room with fine materials",
  },
  salleDeBain: {
    src: `${dir}/properties/salle-de-bain.jpg`,
    alt: "Spa-style marble bathroom",
  },
  interieurLuxe: {
    src: `${dir}/properties/interieur-luxe.jpg`,
    alt: "Exceptional interior with high-end finishes",
  },
  salonLumiere: {
    src: `${dir}/properties/salon-lumiere.jpg`,
    alt: "Living room bathed in natural light",
  },
  maisonJardin: {
    src: `${dir}/properties/maison-jardin.jpg`,
    alt: "Family house with a large garden",
  },
  chambreDouce: {
    src: `${dir}/properties/chambre-douce.jpg`,
    alt: "Bedroom in soft natural tones",
  },
  cuisineBois: {
    src: `${dir}/properties/cuisine-bois.jpg`,
    alt: "Solid wood and natural stone kitchen",
  },
} as const satisfies Record<string, PlaceholderImage>;

export const portraits = {
  agentClaire: {
    src: `${dir}/team/claire-fontaine.jpg`,
    alt: "Claire Fontaine, founder of vantachile",
  },
  agentMarc: {
    src: `${dir}/team/christian-emmanuel.jpg`,
    alt: "Christian Emmanuel, Head of Transactions",
  },
  agentNoah: {
    src: `${dir}/team/noah-bertrand.jpg`,
    alt: "Noah Bertrand, luxury property expert",
  },
  agentSofia: {
    src: `${dir}/team/fadimata-diallo.jpg`,
    alt: "Fadimata Diallo, client relations manager",
  },
  clientHenri: {
    src: `${dir}/clients/henri-d.jpg`,
    alt: "Henri D., property owner and vantachile client",
  },
  clientElena: {
    src: `${dir}/clients/elena-m.jpg`,
    alt: "Elena M., buyer of a luxury property",
  },
  clientYanis: {
    src: `${dir}/clients/yanis-k.jpg`,
    alt: "Yanis K., real estate investor",
  },
  clientAmelie: {
    src: `${dir}/clients/amelie-r.jpg`,
    alt: "Amélie R., satisfied client",
  },
} as const satisfies Record<string, PlaceholderImage>;
