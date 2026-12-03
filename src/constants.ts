import bunker from "./assets/images/bunker.jpg";
import office from "./assets/images/office.jpg";
import bridge from "./assets/images/bridge.jpg";
import container from "./assets/images/container.jpg";

import media1 from "./assets/images/helmets.jpg";
import media2 from "./assets/images/helmets2.jpg";
import media3 from "./assets/images/helmets3.jpg";
import media4 from "./assets/images/helmets4.jpg";

import feature1 from "./assets/images/people.png";
import feature2 from "./assets/images/glasses.png";
import feature3 from "./assets/images/lightning.png";
import feature4 from "./assets/images/map.png";

import vkIcon from "./assets/icons/vk-logo.png";
import tgIcon from "./assets/icons/telegram.png";
import instIcon from "./assets/icons/instagram.png";

import contacts1 from "./assets/images/telephone.png";
import contacts2 from "./assets/images/location.png";
import contacts3 from "./assets/images/clock.png";

export const features = [
  {
    title: "2-10 игроков",
    description: "Играй с друзьями, коллегами или семьёй",
    icon: feature1,
  },
  {
    title: "Полное погружение",
    description: "Свободное перемещение по арене",
    icon: feature2,
  },
  {
    title: "Активный отдых",
    description: "Динамичные сценарии и командные миссии",
    icon: feature3,
  },
  {
    title: "Реальное пространство",
    description: "Большая игровая арена в твоём городе",
    icon: feature4,
  },
];

export const maps = [
  { title: "Бункер", numPlayers: "2-6", img: bunker },
  { title: "Контейнер", numPlayers: "2-10", img: office },
  { title: "Мост", numPlayers: "2-10", img: bridge },
  { title: "Офис", numPlayers: "2-8", img: container },
];

export const media = [
  { src: media1, description: "helmets1" },
  { src: media2, description: "helmets2" },
  { src: media3, description: "helmets3" },
  { src: media4, description: "helmets4" },
];

export const prices = [
  {
    title: "30 минут",
    numPlayers: "До 10 игроков",
    price: "500 ₽",
    isRed: false,
  },
  {
    title: "60 минут",
    numPlayers: "До 10 игроков",
    price: "900 ₽",
    isRed: true,
  },
  {
    title: "90 минут",
    numPlayers: "До 10 игроков",
    price: "1200 ₽",
    isRed: false,
  },
];

export const socialsIcons = [
  { icon: vkIcon, link: "https://vk.ru/vrarena_kerch" },
  { icon: tgIcon, link: "" },
  { icon: instIcon, link: "" },
];

export const contactsIcons = [
  { icon: contacts1, text: "+7 (978) 123-45-67" },
  { icon: contacts2, text: "Керчь, ул. Ленина, 15" },
  { icon: contacts3, text: "Ежедневно, 10:00 - 22:00" },
];
