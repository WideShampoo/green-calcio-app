export const ARROW_IMAGE_PATHS = [
  '/FrecciaGiu.png',
  '/FrecciaSuDestra.png',
  '/FrecciaGiuDestra.png',
  '/FrecciaSu.png'
];

export const getPlayerArrowImageSrc = (player) => {
  if (ARROW_IMAGE_PATHS.includes(player?.arrowImage)) {
    return player.arrowImage;
  }

  const seed = String(player?.id || player?.name || '')
    .split('')
    .reduce((sum, char) => sum + char.charCodeAt(0), 0);

  return ARROW_IMAGE_PATHS[seed % ARROW_IMAGE_PATHS.length];
};
