/*import bg1 from "../assets/bg_1.webp";
import bg2 from "../assets/bg_2.webp";
import bg3 from "../assets/bg_3.webp";
import bg4 from "../assets/bg_4.webp";
import bg6 from "../assets/bg_6.webp";
import bg7 from "../assets/bg_7.webp";*/

import bg5 from "../assets/bg_5.webp";

const backgrounds = [bg5];

export const getRandomBackground = () =>
  backgrounds[Math.floor(Math.random() * backgrounds.length)];
