import { specimens } from "./specimens.js";

const t = (en, mn) => ({ en, mn });

export const allCategories = {
  birds: [
    { slug: "songbirds", icon: "i-songbird", specimen: "blue-jay", label: t("Songbirds", "Жиргээчид") },
    { slug: "kingfishers", icon: "i-kingfisher", specimen: "kingfisher", label: t("Kingfishers", "Загасчин") },
    { slug: "owls", icon: "i-owl", specimen: "screech-owl", label: t("Owls", "Шар шувуу") },
    { slug: "hummingbirds", icon: "i-hummingbird", specimen: "hummingbird", label: t("Hummingbirds", "Колибри") },
    { slug: "raptors", icon: "i-raptor", specimen: "golden-eagle", label: t("Raptors", "Махчин") },
    { slug: "waders", icon: "i-wader", specimen: "boat-billed-heron", label: t("Waders", "Усны шувуу") },
  ],
  myths: [
    { slug: "fire-birds", icon: "i-flame", specimen: "phoenix", label: t("Fire birds", "Галт шувуу") },
    { slug: "sea-monsters", icon: "i-wave", specimen: "kraken", label: t("Sea monsters", "Далайн мангас") },
    { slug: "dragons", icon: "i-claw", specimen: "dragon", label: t("Dragons", "Луу") },
    { slug: "chimeras", icon: "i-skull", specimen: "griffin", label: t("Chimeras", "Химер") },
    { slug: "giants", icon: "i-peak", specimen: "titan", label: t("Giants", "Аварга") },
    { slug: "tricksters", icon: "i-mask", specimen: "kappa", label: t("Tricksters", "Мэхлэгч") },
  ],
};

function visibleCategories(volume) {
  return allCategories[volume]
    .map((cat) => {
      const count = specimens.filter(
        (s) => s.volume === volume && s.id === cat.specimen
      ).length;
      return { ...cat, count };
    })
    .filter((cat) => cat.count > 0);
}

export const categories = {
  birds: visibleCategories("birds"),
  myths: visibleCategories("myths"),
};
