/** A see-through version of any colour, including CSS variables. */
export const tint = (color, percent) => `color-mix(in srgb, ${color} ${percent}%, transparent)`;
