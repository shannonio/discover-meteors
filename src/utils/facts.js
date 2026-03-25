export const formatMass = (mass) => {
  if (mass >= 1000) {
    return `${(mass / 1000).toFixed(1)} kg`;
  }
  return `${mass.toFixed(0)} g`;
};

export const getMassStory = (mass) => {
  if (mass < 50) return "This one is tiny — smaller than many snack bars.";
  if (mass < 500)
    return "This one is about the size of a small rock you could hold in your hand.";
  if (mass < 5000)
    return "This meteorite is pretty hefty — definitely not pocket-sized.";
  if (mass < 50000)
    return "This is a very large meteorite compared with most in the dataset.";
  return "Wow — this is a giant space rock by meteorite standards.";
};

export const getAgeStory = (yearNum) => {
  const age = new Date().getFullYear() - yearNum;

  if (age < 25) return "This meteorite was found or fell fairly recently.";
  if (age < 75)
    return "This meteorite has been part of Earth’s story for decades.";
  if (age < 150)
    return "This meteorite connects us to people living more than a century ago.";
  return "This meteorite has been known on Earth for a very long time.";
};

export const getClassStory = (recclass) => {
  const lower = recclass.toLowerCase();

  if (lower.includes("chondrite")) {
    return "Chondrites are some of the most common meteorites and can contain very ancient material from the early solar system.";
  }

  if (lower.startsWith("h")) {
    return "H-type meteorites are common stony meteorites with relatively high iron content.";
  }

  if (lower.startsWith("l")) {
    return "L-type meteorites are stony meteorites with less iron than H-types.";
  }

  if (lower.includes("iron")) {
    return "Iron meteorites are especially exciting because they may come from the metallic core of an ancient asteroid.";
  }

  return "Scientists use meteorite classes to group space rocks by what they are made of.";
};

export const getFunFacts = (meteorite) => {
  return [
    getMassStory(meteorite.mass),
    getAgeStory(meteorite.yearNum),
    getClassStory(meteorite.recclass),
    `It was recorded in ${meteorite.regionLabel}.`,
    `Its location is in the ${meteorite.hemisphere}.`,
  ];
};

export const getChallengePrompt = (meteorite) => {
  if (!meteorite) {
    return "Can you find a meteorite that is older than 1900 or heavier than 10 kilograms?";
  }

  if (meteorite.mass > 10000) {
    return "Challenge complete: you found a really heavy meteorite.";
  }

  if (meteorite.yearNum < 1900) {
    return "Challenge complete: you found a meteorite recorded before 1900.";
  }

  return "Next challenge: can you find an even older or heavier meteorite?";
};
