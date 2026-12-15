export const getDarioRocchiImageSrc = (date = new Date()) => {
  const isChristmas = isChristmasThemeActive(date);

  return isChristmas
    ? '/Dario_Rocchi_Babbo_Natale.webp'
    : '/Dario_Rocchi.webp';
};

export const isChristmasThemeActive = (date = new Date()) => {
  const month = date.getMonth();
  const day = date.getDate();

  return (month === 11 && day >= 6) || (month === 0 && day <= 7);
};
