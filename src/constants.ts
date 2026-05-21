export const SOURCE_REPUTATION: { [key: string]: number } = {
  "BBC World": 95,
  "BBC News": 95,
  "Reuters": 98,
  "Al Jazeera": 88,
  "CNN": 82,
  "CNN World": 82,
  "The Guardian": 90,
  "Sky News": 85,
  "DW News": 92,
  "France 24": 89,
  "Dawn": 85,
  "Geo News": 78,
  "ARY News": 72,
  "Express Tribune": 75,
  "Samaa News": 70,
  "Times of India": 80,
  "The Hindu": 92,
  "NDTV": 84,
  "Fox News": 65,
  "The National": 82,
  "Khaleej Times": 78,
  "ABC News": 88,
  "Washington Post": 92,
  "Russia Today": 55,
  "TASS": 60,
  "South China Morning Post": 85,
  "Snopes": 98,
  "PolitiFact": 95,
  "FactCheck.org": 97
};

export const getSourceReputation = (name: string): number => {
  return SOURCE_REPUTATION[name] || 75; // Default to 75 for unknown sources
};
