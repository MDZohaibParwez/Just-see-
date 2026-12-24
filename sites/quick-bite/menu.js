// Rate ya item badalna ho to sirf yeh file badlo.
const SHOP = {
  whatsapp: '918434926412', // country code ke saath, bina +
  phones: ['8434926412', '8541083880'],
  mapsQuery: 'Quick Bite, Church Road, Near Metha Compound, Azad Road',
};
// [item, rate, cart mein dikhne wala naam (optional)]
const MENU = [
  { id: 'pizza', col: 0, name: 'Pizza', art: 'slice', items: [
    ['Burger Pizza', 40], ['Cheese Pizza', 49], ['Pizza Roll', 49], ['Peri Peri', 65, 'Peri Peri Pizza'],
    ['Sweet Corn', 69, 'Sweet Corn Pizza'], ['Farm House', 79, 'Farm House Pizza'], ['Mushroom', 99, 'Mushroom Pizza'],
    ['Paneer Pizza', 99], ['Signature Cheese Burst', 200] ] },
  { id: 'frankie', col: 1, name: 'Frankie (Roll)', art: 'roll', items: [
    ['Veg', 35, 'Veg Frankie'], ['Veg Cheese', 50, 'Veg Cheese Frankie'], ['Paneer', 50, 'Paneer Frankie'],
    ['Garlic', 50, 'Garlic Frankie'], ['Mushroom', 50, 'Mushroom Frankie'] ] },
  { id: 'burger', col: 2, name: 'Burger & Snacks', art: 'burger', items: [
    ['Veg Burger', 30], ['Veg Cheese Burger', 50], ['Vada Pav', 20], ['Masala Papad', 20] ] },
  { id: 'toast', col: 1, name: 'Toast', art: 'toast', items: [
    ['Garlic', 30, 'Garlic Toast'], ['Cheese Chutney', 50, 'Cheese Chutney Toast'],
    ['Cheese Garlic', 50, 'Cheese Garlic Toast'], ['Veg Cheese', 60, 'Veg Cheese Toast'] ] },
  { id: 'chinese', col: 2, name: 'Chinese', art: 'wok', items: [
    ['Chowmein', 40], ['Manchow Soup', 30], ['Paneer Chilli', 150], ['Mushroom Chilli', 160] ] },
  { id: 'maggi', col: 1, name: 'Maggi', art: 'bowl', items: [
    ['Masala', 30, 'Masala Maggi'], ['Veg Cheese', 40, 'Veg Cheese Maggi'] ] },
  { id: 'chai', col: 2, name: 'Tea & Coffee', art: 'chai', items: [
    ['Tea', 15], ['Coffee', 20], ['Bournvita', 25] ] },
  { id: 'addon', col: 0, name: 'Add-on Extra', art: 'cheese', items: [
    ['Paneer', 25, 'Extra Paneer'], ['Mushroom', 25, 'Extra Mushroom'], ['Veg Cheese', 25, 'Extra Veg Cheese'] ] },
];
// Jodi: naam upar ke cart naam se match hona chahiye. Total khud judta hai.
const JODI = [
  { name: 'Chai break', line: 'Shaam ke chaar baje wali.', items: { 'Tea': 1, 'Vada Pav': 1 }, art: ['chai', 'burger'] },
  { name: 'Akele ka dinner', line: 'Garam soup, garam noodles.', items: { 'Manchow Soup': 1, 'Chowmein': 1 }, art: ['bowl', 'wok'] },
  { name: 'Do dost', line: 'Ek ek pizza, toast aadha aadha.', items: { 'Burger Pizza': 2, 'Cheese Garlic Toast': 1, 'Coffee': 2 }, art: ['slice', 'toast', 'chai'] },
];
