/**
 * The sets that leave something, by set, and what. Sizes and distances are measured against the size of the die.
 *
 * - `kind`     "powder" is soft and grainy, "ember" burns out, "slime" is wet, "ring" spreads out, and "icon" is one of `icons`
 * - `colours`  each mark is somewhere between the two
 * - `size`     how wide each mark is, and `every`, how far apart they are
 * - `life`     how many seconds each lasts
 * - `strong`   how solid it is, up to 1
 * - `spread`   how far to the side it can land
 * - `walk`     that they're footprints: left, then right, facing the way it's going
 * - `grow`     how much bigger it gets
 * - `glow`     how much of its light spills out
 * - `dull`     that slime has no spots of wet shine on it
 * - `kinds`    what's different for each of the set's kinds, by number, such as { 1: { colours: [...] } }, or null for none
 * - `also`     something else now and then, with how often
 * - `off`      that it only leaves one if a player turns it on
 */
export const TRAILS = {};
