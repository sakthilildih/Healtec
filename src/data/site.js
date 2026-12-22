// Contact details used everywhere on the site.
export const site = {
  name: 'HealTec Healthcare',
  phone: '+919840915905',
  phoneText: '98409 15905',
  whatsapp: '919840915905',
  email: '', // not in the brochure: add it here and the email buttons appear
  address: '18/1, Thangavel Nagar, Vajravel Nagar 4th Street, Kolathur, Chennai 600099'
};
export const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
export const ask = (thing) => wa(`Hello HealTec, I would like details and a price for ${thing}.`);
