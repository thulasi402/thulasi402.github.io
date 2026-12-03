export const card =
  "relative rounded-2xl border border-line bg-linear-to-b from-surface-2/90 to-surface/90 shadow-[inset_0_1px_0_0_rgb(255_255_255/0.04)]";

/**
 * A card that runs edge to edge on phones and becomes a regular card from `sm` up. It must sit
 * directly inside a container with `px-5` padding, which its negative margin cancels out.
 */
export const cardBleed =
  "relative -mx-5 border-y border-line bg-linear-to-b from-surface-2/90 to-surface/90 shadow-[inset_0_1px_0_0_rgb(255_255_255/0.04)] sm:mx-0 sm:rounded-2xl sm:border";

export const cardHover =
  "transition duration-300 hover:-translate-y-0.5 hover:border-accent/45 hover:shadow-[inset_0_1px_0_0_rgb(255_255_255/0.06),0_20px_44px_-26px_rgb(59_130_246/0.7)]";

/* Stretches a link inside a `relative` card so the whole card is clickable while the link text stays the accessible name. */
export const stretchedLink = "after:absolute after:inset-0 after:rounded-2xl";
