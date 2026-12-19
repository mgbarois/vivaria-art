// Scientific name followed by the common names used in Field Note titles.
export const species: Record<string, string[]> = {
  "Adiantum": ["maidenhair", "maidenhair fern"],
  "Anemone nemorosa": ["wood anemone"],
  "Bombus": ["bumblebee"],
  "Equisetum arvense": ["horsetail"],
  "Fittonia albivenis": ["pink nerve plant", "purple nerve plant", "white nerve plant"],
  "Geotrupes stercorarius": ["dor beetle"],
  "Lavandula angustifolia": ["lavender"],
  "Lobaria pulmonaria": ["tree lungwort lichen"],
  "Macrolepiota procera": ["parasol mushroom"],
  "Matteuccia struthiopteris": ["ostrich fern"],
  "Physalia physalis": ["man-o-war jellyfish"],
  "Pinus resinosa": ["red pine"],
  "Quercus palustris": ["pin oak"],
  "Quercus robur": ["english oak"],
  "Tanacetum vulgare": ["tansy"],
  "Wisteria sinensis": ["purple wisteria"],
  "Xanthoria parietina": ["golden shield lichen"],
};

const aliases = Object.entries(species)
  .flatMap(([scientificName, names]) =>
    names.map(commonName => ({ scientificName, commonName })),
  )
  .sort((a, b) => b.commonName.length - a.commonName.length);

export function matchSpecies(title: string) {
  const matches: { start: number; end: number; scientificName: string }[] = [];
  const text = title.toLowerCase();
  for (const { commonName, scientificName } of aliases) {
    const name = commonName.trim().toLowerCase();
    if (!name) continue;
    let start = text.indexOf(name);
    while (start >= 0) {
      const end = start + name.length;
      const adjacent = text.charAt(start - 1) + text.charAt(end);
      if (!/[\p{L}\p{N}]/u.test(adjacent) &&
          !matches.some(m => start < m.end && end > m.start)) {
        matches.push({ start, end, scientificName });
      }
      start = text.indexOf(name, start + 1);
    }
  }
  return matches.sort((a, b) => a.start - b.start);
}
