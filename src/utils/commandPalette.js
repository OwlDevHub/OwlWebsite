export const COMMAND_PALETTE_EVENT = "owl:command-palette";

export const openCommandPalette = () =>
  window.dispatchEvent(new Event(COMMAND_PALETTE_EVENT));
