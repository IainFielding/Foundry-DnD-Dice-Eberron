# Sogrom's D&D Dice - Eberron

<img src="assets/cover.webp" alt="Some of the dice">

Roll with dice from the Eberron of Dungeons & Dragons in Foundry VTT. There are 9 sets for [Dice So Nice](https://foundryvtt.com/packages/dice-so-nice): one series each for Forge of the Artificer and Rising from the Last War. They all move while they're on the table, and 4 glow.

> **For personal use only.** You're welcome to install the module and roll its dice in your own games. Please don't copy, reuse, share or republish any of it. Only Foundry Gaming, which makes Foundry VTT, may distribute it. This isn't an open source project, and contributions aren't accepted. See the [LICENSE](LICENSE).

[The dice](#the-dice) · [Installing](#installing) · [Choosing your dice](#choosing-your-dice) · [Settings](#settings) · [Coins](#coins) · [Hidden rolls](#hidden-rolls) · [Sogrom's other dice](#sogroms-other-dice)

## The dice

Every set has a d2, d4, d6, d8, d10, d12, d20, d100, a Fate die (`/roll 1df`) and a coin. These are the d20s, as they look in Foundry. Sets marked 🔆 also glow.

[Eberron: Forge of the Artificer](#eberron-forge-of-the-artificer) · [Eberron: Rising from the Last War](#eberron-rising-from-the-last-war)

### Eberron: Forge of the Artificer

<table>
  <tr>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/warforged.webp" width="190" alt="The Last War d20"><br>
      <b>The Last War</b><br>Bronze gears over a warm core
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/lightningrail.webp" width="190" alt="Lightning Rail d20"><br>
      <b>Lightning Rail 🔆</b><br>Bolts racing from stone to stone
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/dragonshards.webp" width="190" alt="Dragonshards d20"><br>
      <b>Dragonshards</b><br>Gold, crimson and blue shards that catch the light
    </td>
  </tr>
</table>

### Eberron: Rising from the Last War

<table>
  <tr>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/sharn.webp" width="190" alt="Sharn, City of Towers d20"><br>
      <b>Sharn, City of Towers</b><br>Lit towers and bridges at dusk, with skycoaches passing
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/airship.webp" width="190" alt="Lyrandar Airship d20"><br>
      <b>Lyrandar Airship 🔆</b><br>Ships in the clouds, in their rings of fire
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/silverflame.webp" width="190" alt="The Silver Flame d20"><br>
      <b>The Silver Flame 🔆</b><br>A tall, cold fire that holds back the dark
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/mournland.webp" width="190" alt="The Mournland d20"><br>
      <b>The Mournland</b><br>Jagged glass, gray mist and living spells
    </td>
  </tr>
  <tr>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/dragonmarks.webp" width="190" alt="Dragonmarks d20"><br>
      <b>Dragonmarks 🔆</b><br>Curling marks that blaze with power
    </td>
    <td align="center" valign="top" width="200">
      <img src="docs/moving/lordofblades.webp" width="190" alt="The Lord of Blades d20"><br>
      <b>The Lord of Blades</b><br>Ranks of steel, thrust up from the forge
    </td>
  </tr>
</table>

## Installing

You need Foundry VTT v14 and Dice So Nice 7.0.0 or later. You don't need the books or modules the dice are named after.

1. On Foundry's setup screen, open **Add-on Modules** and choose **Install Module**.
2. Paste this into **Manifest URL**, and choose **Install**:

   ```
   https://github.com/IainFielding/Foundry-DnD-Dice-Eberron/releases/latest/download/module.json
   ```

3. Turn on **Sogrom's D&D Dice - Eberron** and **Dice So Nice** in your world.

It's about 15 MB. To update, choose **Update** beside the module on the setup screen.

## Choosing your dice

Open Dice So Nice's settings and pick a set under **D&D: Eberron**. Each player picks their own, for all their dice or for each type.

## Settings

These are in Dice So Nice's settings: choose the cog beside your dice pack. Each set has its own, and everyone sees what you pick. Only **Animated dice** starts turned on, so the rest are yours to turn on if you'd like them.

- **Animated dice:** turn it off to have a set's dice stay still.
- **The highest side:** to have the D&D dragon ampersand in place of the highest number, such as the 20 on a d20, use **Highest side**. The d4 and the coin stay as they are. It's only in D&D worlds, as the ampersand comes from the D&D system.
- **Reacting to the roll:** every set can react when a die rolls its highest number, or its lowest. Sets marked 🔆 shine brighter, or dim. On the others a bright gleam crosses the die, or its colour drains away. It starts turned off. To turn it on for a set, use **React to the highest and lowest numbers**. Coins, d2s, d4s and hidden rolls never react, and nor do any dice while **Animated dice** is off.
- **Seeing them for longer:** Dice So Nice clears dice away two seconds after they land. To give them longer, raise **Millisecs Before Hiding** or turn off **Automatically Hide** in its settings.
- **Seeing the glow:** turn on **Realistic lighting** and **Glowing lights** in Dice So Nice's settings.

If dice slow your computer down, turn down the shadows and the other graphics in Dice So Nice's settings.

## Coins

Flip a coin with `/roll 1dc`. It's gold in every set, with the set's own emblem engraved on heads and Foundry's logo on tails. A d2 is a coin with numbers, in the set's own look.

## Hidden rolls

Each set has its own ghost dice, with "?" on every side, so a hidden roll doesn't give its result away. They don't move or glow. Turn on **Show Ghost dice for hidden rolls** in Dice So Nice's settings.

## Sogrom's other dice

They all work together, and none of the sets are the same:

- [Sogrom's D&D Dice](https://github.com/IainFielding/Foundry-DnD-Dice) has 15 sets, for the core rulebooks and the starter set
- [Sogrom's D&D Dice - Forgotten Realms](https://github.com/IainFielding/Foundry-DnD-Dice-Forgotten-Realms) has 39 sets, for Faerûn and its adventures
- [Sogrom's D&D Dice - Other Worlds](https://github.com/IainFielding/Foundry-DnD-Dice-Other-Worlds) has 18 sets, for Ravenloft, Theros, the Feywild and beyond
- [Sogrom's D&D Dice - World of Warcraft](https://github.com/IainFielding/Foundry-DnD-Dice-World-of-Warcraft) has 12 sets, for World of Warcraft
- [Sogrom's D&D Dice - Classes](https://github.com/IainFielding/Foundry-DnD-Dice-Classes) has 13 sets, for the classes
- [Sogrom's D&D Dice - Dragons](https://github.com/IainFielding/Foundry-DnD-Dice-Dragons) has 15 sets, for chromatic, metallic and gem dragons
- [Sogrom's D&D Dice - Species](https://github.com/IainFielding/Foundry-DnD-Dice-Species) has 31 sets, for the species, from the Aasimar to the Worgen
- [Sogrom's D&D Dice - Monsters](https://github.com/IainFielding/Foundry-DnD-Dice-Monsters) has 17 sets, for monsters, from the Beholder to the Tarrasque
- [Sogrom's D&D Dice - Damage Types](https://github.com/IainFielding/Foundry-DnD-Dice-Damage-Types) has 13 sets, one for each type of damage
- [Sogrom's D&D Dice - Legends & Villains](https://github.com/IainFielding/Foundry-DnD-Dice-Legends-Villains) has 24 sets, for famous heroes and villains

## Credits

Most of the symbols are from [game-icons.net](https://game-icons.net), by its contributors, under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). This module isn't affiliated with or endorsed by Wizards of the Coast. See [LICENSE](LICENSE).

What's new is on the [releases page](https://github.com/IainFielding/Foundry-DnD-Dice-Eberron/releases).
