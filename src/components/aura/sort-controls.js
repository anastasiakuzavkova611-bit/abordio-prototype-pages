import {selectedRadioIcon} from './selection-controls.js';

export function sortHeaderAction({button, label}) {
  return `<button type="button" class="sort-header-action" ${button} aria-label="${label}" aria-haspopup="dialog"><span class="map-sort-icon" aria-hidden="true"></span></button>`;
}

export function sortOptionsMarkup({options, selected, img, name="map-sort"}) {
  return `<h2 id="sort-dialog-heading">Sort</h2>${sortRadioList({options,selected,img,name,labelledBy:'sort-dialog-heading'})}`;
}

export function sortRadioList({options, selected, img, name, labelledBy}) {
  return `<div class="booking-radio-list sort-radio-list" role="radiogroup" aria-labelledby="${labelledBy}">${options.map(([value,label])=>`
    <label><input type="radio" name="${name}" value="${value}" ${selected===value?'checked':''}><span class="booking-radio-art">${img('3ba7b.svg','off')}${selectedRadioIcon('on')}</span><span>${label}</span></label>
  `).join('')}</div>`;
}
