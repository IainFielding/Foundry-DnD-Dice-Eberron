/** What moves on the sets for Eberron, by set. index.mjs says how they're written. */
export const EBERRON = {
  /* ---- Eberron: Forge of the Artificer ---- */
  warforged: /* glsl */`
    // The workings under a warforged's plating: bronze gears that turn, over a warm core
    float core = dndCore(56.0);
    float brush = dndNoise(vec3(spot.x * 0.9, spot.y / 20.0, side.x * 9.0)).x;
    paint = mix(#1c1610, #3c3024, brush) + (#ff9828 * core * 0.12);
    vec2 p = spot + (side.xy * 80.0);
    for ( int i = 0; i < 2; i++ ) {
      float n = float(i), size = 42.0 - (n * 17.0);
      vec2 grid = (p / size) + (n * 0.5), cell = floor(grid);
      vec2 at = (fract(grid) - 0.5) * 2.0;
      float way = mod(cell.x + cell.y + n, 2.0) < 0.5 ? 1.0 : -1.0;
      dndUnit = size * 0.5;
      float gear = dndIcon(@cog, dndTurn(at, way * time * mix(0.35, 0.6, n)));
      float lit = 0.5 + (0.5 * sin((atan(at.y, at.x) * 2.0) + 0.8));
      vec3 metal = mix(mix(#7c5424, #ecc078, lit), mix(#4c5860, #b8c4c8, lit), n);
      paint = mix(paint, metal * mix(0.85, 1.05, brush), gear);
      core *= 1.0 - (gear * 0.8);
    }
    shine = #ff8420 * core * 0.28;`,
  lightningrail: /* glsl */`
    // The lightning rail: bolts racing from stone to stone, along lines that run right round the die
    float across = dot(dndSpot, vec3(0.36, 0.48, -0.80)), along = dot(dndSpot, vec3(0.80, -0.60, 0.0));
    float track = floor(across / 21.0), at = (fract(across / 21.0) - 0.5) * 21.0;
    vec3 own = dndHash(vec3(track, 4.0, 9.0));
    paint = mix(#141a2c, #2c3854, dndNoise(vec3(across, along, 0.0) / vec3(3.0, 26.0, 1.0)).x);
    float sleeper = step(0.62, fract(along / 7.5)) * step(abs(at), 6.5);
    paint = mix(paint, #54432f, sleeper * 0.8);
    float jag = (dndNoise(vec3(along / 5.0, floor(time * 14.0), track)).x - 0.5) * 7.0;
    float pulse = fract((along / 190.0) - (time * mix(0.5, 0.8, own.x)) + own.y);
    float train = smoothstep(0.0, 0.03, pulse) * smoothstep(0.42, 0.05, pulse);
    float bolt = dndLine(at - jag, 0.5) * train, halo = exp(-abs(at - jag) / 2.4) * train;
    float rail = dndLine(abs(at) - 4.5, 0.7);
    paint = mix(paint, mix(#8c98a8, #d0f0ff, train), rail);
    paint = mix(paint, #5cc0ff, halo * 0.75);
    paint = mix(paint, #ffffff, bolt);
    shine = #48b0ff * ((halo * 0.55) + (bolt * 0.9) + (rail * train * 0.25));
    glow = #48b0ff * ((halo * 0.35) + (bolt * 0.9));`,
  dragonshards: /* glsl */`
    // Dragonshards of the Ring, the land and the deep: gold, crimson and blue, each with something swirling in it
    vec3 own;
    float edge = dndTiles((spot + (side.xy * 90.0)) / 22.0, own) * 22.0;
    vec3 tone = own.z < 0.34 ? #ffb828 : own.z < 0.67 ? #e8203c : #3868ff;
    vec3 dark = own.z < 0.34 ? #7c3c04 : own.z < 0.67 ? #4c0414 : #0c1460;
    // Each is cut at its own angle, so they catch the light in turn
    float tilt = dot(spot, own.xy - 0.5) * 0.10;
    float catching = pow(0.5 + (0.5 * sin((time * 0.8) + (own.x * 40.0) + tilt)), 4.0);
    vec3 swirl = dndCloud((dndDeep(12.0) / 13.0) + (own * 30.0) + (vec3(0.4, 0.3, -0.4) * time * 0.4));
    float vein = smoothstep(0.12, 0.0, abs(swirl.x - 0.5));
    paint = mix(dark, tone, smoothstep(0.2, 0.8, swirl.y));
    paint = mix(paint, mix(tone, #ffffff, 0.6), max(vein * 0.8, catching * 0.6));
    paint = mix(paint, #0c0a14, smoothstep(1.1, 0.4, edge));
    paint = mix(paint, mix(tone, #ffffff, 0.7), smoothstep(0.7, 0.0, abs(edge - 1.9)) * 0.6);
    shine = tone * ((vein * 0.30) + (catching * 0.25)) * smoothstep(0.6, 1.4, edge);`,

  /* ---- Eberron: Rising from the Last War ---- */
  sharn: /* glsl */`
    // Sharn at dusk: towers that go up out of sight, with bridges between them, lit windows and skycoaches passing
    float up = clamp((spot.y / 90.0) + 0.5, 0.0, 1.0);
    paint = mix(#ffa850, #54387c, smoothstep(0.15, 0.80, up));
    paint = mix(paint, #ffd8a0, smoothstep(0.55, 0.85, dndCloud(vec3((spot.x + (time * 2.0)) / 34.0, spot.y / 9.0, side.x * 9.0)).x) * 0.5);
    float lamps = 0.0;
    for ( int i = 0; i < 3; i++ ) {
      float n = float(i), size = 15.0 + (n * 6.0);
      float x = (spot.x + (side.x * 90.0) + (time * (0.5 + (n * 0.7))) + (n * 9.0)) / size, cell = floor(x);
      vec3 own = dndHash(vec3(cell, n, side.y * 30.0));
      float at = abs(fract(x) - 0.5) * size, wide = size * mix(0.24, 0.36, own.x);
      float top = mix(24.0, -20.0, n / 2.0) + ((own.y - 0.5) * 34.0);
      // It narrows in steps, to a spire
      float tier = max(ceil((spot.y - top + 26.0) / 13.0), 0.0);
      float half_ = spot.y < top ? wide - (tier * 0.9) : (wide - 1.8) * (1.0 - ((spot.y - top) / 13.0));
      float tower = dndLine(at, max(half_, 0.0)) * step(spot.y, top + 13.0);
      float level = (spot.y - (own.z * 17.0)) / 27.0;
      float bridge = dndLine((fract(level) - 0.5) * 27.0, 0.9) * step(spot.y, top - 8.0);
      float arch = step(fract(level) - 0.5, 0.0) * step(0.5 - (0.22 * (1.0 - pow(1.0 - (at / size * 2.0), 2.0))), fract(level)) * step(spot.y, top - 8.0);
      vec3 stone = mix(#a0668c, #281c3c, n / 2.0);
      paint = mix(paint, stone * 0.92, max(bridge, arch * 0.8));
      paint = mix(paint, stone * mix(0.82, 1.25, smoothstep(-1.0, 1.0, (fract(x) - 0.5) * size / wide)), tower);
      vec2 pane = vec2((fract(x) - 0.5) * size / 2.7, spot.y / 4.2);
      vec3 who = dndHash(vec3(floor(pane), cell + (n * 50.0)));
      vec2 in_ = abs(fract(pane) - 0.5);
      float lit = step(in_.x, 0.22) * step(in_.y, 0.28) * step(0.55, who.x) * step(at, half_ - 1.0) * step(spot.y, top - 1.0);
      lit *= 0.75 + (0.25 * sin((time * (0.5 + who.y)) + (who.z * 40.0)));
      paint = mix(paint, #ffd878, lit);
      lamps = max(lamps * (1.0 - tower), lit);
      // A skycoach, crossing between this row of towers and the next
      float go = fract((time * mix(0.05, 0.09, side.z)) + (n * 0.37) + side.x);
      vec2 coach = spot - vec2((go - 0.5) * 170.0 * (n == 1.0 ? -1.0 : 1.0), ((side.y - 0.5) * 30.0) + (n * 13.0) - 14.0 + (sin(time + n) * 1.5));
      float hull = dndLine(length(coach / vec2(2.6, 1.0)), 1.3), lamp = exp(-dot(coach, coach) / 14.0);
      paint = mix(paint, #ffc058, lamp * 0.6);
      paint = mix(paint, #fff4d0, hull);
      lamps = max(lamps, lamp * 0.8);
    }
    shine = #ffa840 * lamps * 0.45;`,
  airship: /* glsl */`
    // A Lyrandar airship, held up by a bound elemental: a ring of fire round its hull, high in the clouds
    vec3 air = dndCloud(vec3((spot.x + (time * 5.0) + (side.x * 90.0)) / 30.0, (spot.y + (side.y * 90.0)) / 14.0, time * 0.05));
    paint = mix(#2c70b0, #88c4e8, smoothstep(-40.0, 40.0, -spot.y));
    paint = mix(paint, #f4f8fc, smoothstep(0.46, 0.74, air.x) * 0.9);
    vec3 which;
    vec2 at = dndPlace(spot + (side.xy * 90.0) + vec2(time * -1.6, 0.0), 39.0, which);
    at.y -= sin((time * 0.9) + (which.x * 20.0)) * 0.10;
    at = dndTurn(at, sin((time * 0.6) + (which.y * 20.0)) * 0.08);
    float soft = clamp(1.6 * dndPixel / dndUnit, 0.02, 0.2);
    // The hull curves up to its prow, with a cabin at the stern, fins above and below, and a deck along the top
    float deck = 0.10 + (0.22 * at.x * at.x * step(0.0, at.x)), keel = deck - (0.36 * sqrt(max(1.0 - pow(at.x / 0.86, 2.0), 0.0)));
    float hull = smoothstep(-soft, soft, deck - at.y) * smoothstep(-soft, soft, at.y - keel) * step(abs(at.x), 0.86);
    hull = max(hull, smoothstep(soft, -soft, max(abs(at.x + 0.52) - 0.20, abs(at.y - 0.18) - 0.14)));
    hull = max(hull, smoothstep(soft, -soft, max(abs(at.x + 0.62 - (abs(at.y + 0.02) * -0.35)) - 0.09, abs(at.y + 0.02) - 0.62)));
    float a = atan(at.y / 0.86, at.x / 0.30);
    float lick = dndNoise(vec3(cos(a) * 2.4, (sin(a) * 2.4) - (time * 2.2), (which.x * 20.0) + (time * 0.8))).x;
    float off = abs(length(at / vec2(0.30, 0.86)) - 1.0 - ((lick - 0.5) * 0.22));
    float fire = smoothstep(0.34, 0.04, off), hot = smoothstep(0.15, 0.0, off);
    // The far side of the ring is behind the hull
    float front = step(0.0, at.x);
    float shown = fire * mix(1.0 - hull, 1.0, front);
    vec3 wood = mix(#38200f, #a8703c, smoothstep(keel, deck, at.y));
    wood = mix(wood, #e8b850, smoothstep(0.045, 0.015, abs(at.y - deck + 0.05)));
    paint = mix(paint, wood, hull);
    paint = mix(paint, mix(#f06010, #fff0a0, hot), shown);
    shine = #ff7818 * shown * (0.35 + (0.35 * hot));
    glow = #ff7818 * shown * (0.35 + (0.45 * hot));`,
  silverflame: /* glsl */`
    // The Silver Flame: one tall, cold fire behind each number, that holds the dark at bay
    float rise = clamp((q.y + 1.3) / 3.0, 0.0, 1.0);
    vec3 stir = dndNoise(vec3(spot.x / 15.0, (spot.y / 26.0) - (time * 0.75), (time * 0.18) + (side.x * 9.0)));
    float bend = ((stir.x - 0.5) * mix(0.2, 1.1, rise)) + (sin((q.y * 2.6) - (time * 1.7) + (side.y * 6.0)) * 0.20 * rise);
    // Three tongues, each inside the last, that come to a point
    float wide = 1.75 * sqrt(rise) * pow(1.0 - rise, 0.85) * 1.7;
    float in_ = (q.y < -1.3 ? -1.0 : wide) - abs(q.x + bend);
    float outer = smoothstep(-0.03, 0.03, in_), mid = smoothstep(0.30, 0.36, in_ + ((stir.y - 0.5) * 0.4)), core = smoothstep(0.62, 0.68, in_ + ((stir.z - 0.5) * 0.4));
    paint = mix(#080e1c, #1c2844, smoothstep(0.3, 0.8, stir.y));
    paint = mix(paint, mix(#5c6c90, #94a4c4, rise), outer);
    paint = mix(paint, mix(#40506c, #7c90b4, rise), mid);
    paint = mix(paint, mix(#28344c, #5c7098, rise), core);
    float lip = max(smoothstep(0.09, 0.0, abs(in_ - 0.02)), smoothstep(0.07, 0.0, abs(in_ + ((stir.y - 0.5) * 0.4) - 0.33)) * 0.6);
    paint = mix(paint, #f0f6ff, lip);
    // Sparks of it, going up
    vec3 which;
    vec3 p = vec3((spot + (side.xy * 90.0)) / 9.0, 2.0);
    p.y -= time * 1.1;
    float far = dndSpeck(p, which), spark = smoothstep(0.16, 0.05, far) * step(0.6, which.x) * (1.0 - outer);
    paint = mix(paint, #ffffff, spark);
    float light = max(lip, spark);
    shine = #b8ccf8 * light * 0.5;
    rim = #6c80b4;
    glow = #a0b8f0 * light * 0.5;`,
  mournland: /* glsl */`
    // The Mournland: ground fused into jagged glass, dead-gray mist, and living spells that wander through it
    vec3 own;
    float edge = dndTiles((spot + (side.xy * 90.0)) / vec2(15.0, 21.0), own) * 15.0;
    float tilt = dot(spot, own.xy - 0.5) * 0.09, catching = pow(0.5 + (0.5 * sin((time * 0.5) + (own.z * 40.0) + tilt)), 8.0);
    paint = mix(#14201c, #44584c, own.x * 0.8) + (#a8c8b0 * catching * 0.40);
    paint = mix(#060a0a, paint, smoothstep(0.2, 1.0, edge));
    vec3 light = vec3(0.0);
    for ( int i = 0; i < 3; i++ ) {
      float n = float(i), t = (time * mix(0.30, 0.48, n / 2.0)) + (n * 2.1) + (side.z * 30.0);
      vec3 tone = i == 0 ? #a040ff : i == 1 ? #40f090 : #ff7030;
      for ( int k = 0; k < 4; k++ ) {
        float late = t - (float(k) * 0.16);
        vec2 to = vec2(sin(late * 1.3) + (0.5 * sin(late * 2.9)), cos(late * 1.1) + (0.5 * sin((late * 2.3) + n))) * dndReach * 0.95;
        vec2 off = spot - to;
        light += tone * exp(-dot(off, off) / mix(26.0, 6.0, float(k) / 3.0)) * mix(0.9, 0.35, float(k) / 3.0);
      }
    }
    vec3 mist = dndCloud(vec3((spot + vec2(time * 3.0, side.x * 90.0)) / vec2(30.0, 17.0), (time * 0.10) + 3.0));
    float thick = smoothstep(0.36, 0.66, mist.x);
    paint = mix(paint, mix(#74787a, #b4b8b6, mist.y), thick * 0.88);
    paint += light * mix(0.75, 0.5, thick);
    shine = light * 0.40;`,
  dragonmarks: /* glsl */`
    // Dragonmarks: curling lines, more vivid than any tattoo, that blaze as their power's used
    vec3 warm = dndCloud(vec3(spot / 30.0, 4.0 + (side.x * 9.0)));
    paint = mix(#180c2c, #3c2050, warm.x);
    vec2 p = spot + (side.xy * 90.0);
    vec3 which;
    vec2 at = dndPlace(p, 27.0, which);
    float way = which.z < 0.5 ? 1.0 : -1.0, r = length(at), a = atan(at.y, at.x * way);
    // Two arms that curl in to the middle, thick then thin, with a hook on the outside of each
    float arm = fract(((a + (which.x * 6.2832)) / 3.1416) + (log(max(r, 0.05)) * 1.15)) - 0.5;
    float wide = mix(0.24, 0.04, smoothstep(0.15, 1.15, r)), soft = clamp(2.2 * dndPixel / (dndUnit * max(r, 0.1)), 0.03, 0.3);
    float curl = smoothstep(wide + soft, wide - soft, abs(arm)) * smoothstep(1.22, 1.02, r) * smoothstep(0.04, 0.14, r);
    float hook = smoothstep(0.07, 0.0, abs(length(at - vec2(0.62 * way, 0.62)) - 0.24) - 0.03) * step(-0.1, (at.x * way) - 0.55);
    // And finer lines that run between them
    float flow = dndNoise(vec3(p / 17.0, 7.0)).x * 7.0, off = abs(fract(flow) - 0.5);
    float vine = smoothstep(0.13, 0.05, off) * smoothstep(0.85, 1.15, r);
    float mark = max(max(curl, hook), vine * 0.75);
    float wave = pow(0.5 + (0.5 * sin((time * 1.1) - (r * 2.0) + (which.y * 20.0))), 3.0);
    vec3 tone = mix(#1c60ff, #28d0e8, smoothstep(0.3, 0.7, warm.y));
    tone = mix(tone, #a040ff, smoothstep(0.55, 0.8, warm.z));
    paint = mix(paint, tone * 0.45, smoothstep(1.2, 0.2, r) * wave * 0.5);
    paint = mix(paint, mix(tone, #f0fcff, wave * 0.75), mark);
    shine = tone * mark * mix(0.15, 0.75, wave);
    rim = mix(#2c70f0, #7848e8, 0.4);
    glow = tone * mark * mix(0.05, 0.55, wave);`,
  lordofblades: /* glsl */`
    // The Lord of Blades: ranks of steel thrust up out of the forge fire
    vec3 heat = dndCloud(vec3(spot.x / 16.0, (spot.y / 22.0) - (time * 0.45), (time * 0.12) + (side.x * 9.0)));
    float low = smoothstep(1.5, -1.4, q.y);
    float fire = smoothstep(0.30, 0.85, (heat.x * 0.75) + (low * 0.38));
    paint = mix(#1c0c0a, #d84408, fire);
    paint = mix(paint, #ffc040, smoothstep(0.55, 1.0, fire) * 0.8);
    float bare = 1.0;
    for ( int i = 0; i < 3; i++ ) {
      float n = float(i), size = 14.0 + (n * 4.0);
      float x = ((spot.x + (side.y * 90.0) + (n * 6.0)) / size) + (n * 0.33), cell = floor(x);
      vec3 own = dndHash(vec3(cell, n, side.z * 30.0));
      // Each drives upward, holds, then slides back down
      float beat = fract((time * mix(0.10, 0.17, own.y)) + own.x), thrust = smoothstep(0.0, 0.07, beat) * smoothstep(1.0, 0.45, beat);
      float top = mix(28.0, -12.0, n / 2.0) + ((own.z - 0.5) * 18.0) + (thrust * 17.0) - 6.0;
      float lean = (own.x - 0.5) * 0.24, at = ((fract(x) - 0.5) * size) - (lean * (spot.y - top) * 0.3);
      float down = top - spot.y, wide = min(down * 0.42, size * mix(0.20, 0.27, own.y));
      float blade = dndLine(at, max(wide, 0.0)) * step(0.0, down);
      float ridge = smoothstep(-0.7, 0.7, at);
      float gleam = pow(0.5 + (0.5 * sin((down * 0.10) - (time * 1.3) + (own.z * 20.0))), 10.0);
      vec3 steel = mix(mix(#889aa8, #2c343e, ridge), #ffffff, gleam * (1.0 - (ridge * 0.6)) * 0.7);
      steel = mix(steel, #e06820, smoothstep(12.0, 62.0, down) * 0.55);
      steel *= mix(0.62, 1.05, n / 2.0);
      steel = mix(steel, #dce8f0, smoothstep(0.9, 0.0, wide - abs(at)) * 0.65);
      paint = mix(paint, steel, blade);
      bare *= 1.0 - blade;
    }
    shine = #ff6010 * fire * bare * 0.40;`
};
