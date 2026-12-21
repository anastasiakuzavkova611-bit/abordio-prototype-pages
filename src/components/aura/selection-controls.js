export const selectedRadioUrl = new URL('../../assets/figma/10-13558/6e60c.svg', import.meta.url).href

export function selectedRadioIcon(className = '') {
  return `<img class="${className}" src="${selectedRadioUrl}" alt="">`
}
