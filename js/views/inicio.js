import { getCasa } from "../core/store.js";
import { initHero, detenerHero } from "../ui/hero.js";

export const inicioView = {
  name: "inicio",
  title: () => "Alta Costura, Novias y Quinceañeras",

  render() {
    initHero(getCasa());
  },

  leave() { detenerHero(); },
};
