export const getDarioRocchiImageSrc = (date = new Date()) => {
  const month = date.getMonth();
  const day = date.getDate();

  const isDecemberPeriod = month === 11 && day >= 6;
  const isJanuaryPeriod = month === 0 && day <= 7;

  return isDecemberPeriod || isJanuaryPeriod
    ? '/Dario_Rocchi_Babbo_Natale.webp'
    : '/Dario_Rocchi.webp';
};
