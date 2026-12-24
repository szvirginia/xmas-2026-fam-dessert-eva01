// ==========================================================
// 1. BESPOKE SVG ILLUSTRATIONS FOR ALL 9 REAL COOKIES
// ==========================================================

const COOKIE_SVGS = {
  // 1. Klasszikus Linzer (scalloped golden cookie + ruby jam star center + powdered sugar)
  linzer: `
    <svg viewBox="0 0 100 100" width="60" height="60" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="52" r="38" fill="#c9934c"/>
      <g fill="#e5b874" stroke="#b8813b" stroke-width="2">
        <circle cx="50" cy="18" r="10"/><circle cx="72" cy="26" r="10"/>
        <circle cx="82" cy="48" r="10"/><circle cx="74" cy="70" r="10"/>
        <circle cx="52" cy="80" r="10"/><circle cx="29" cy="72" r="10"/>
        <circle cx="18" cy="50" r="10"/><circle cx="27" cy="27" r="10"/>
        <circle cx="50" cy="50" r="34" stroke="none"/>
      </g>
      <!-- Jam center -->
      <polygon points="50,32 55,44 68,44 58,52 62,65 50,57 38,65 42,52 32,44 45,44" fill="#a81d2c" stroke="#7d121d" stroke-width="1.5"/>
      <ellipse cx="47" cy="46" rx="4" ry="2" fill="#e65564" opacity="0.5"/>
      <!-- Powdered sugar dusting -->
      <g fill="#ffffff" opacity="0.75">
        <circle cx="34" cy="30" r="1.5"/><circle cx="66" cy="32" r="1.8"/>
        <circle cx="71" cy="56" r="1.5"/><circle cx="30" cy="60" r="1.6"/>
        <circle cx="52" cy="72" r="1.4"/><circle cx="58" cy="25" r="1.3"/>
      </g>
    </svg>
  `,

  // 2. Mini Bejgli falatka (marbled golden pillow-roll with filling visible on the end)
  bejgli: `
    <svg viewBox="0 0 100 100" width="60" height="60" xmlns="http://www.w3.org/2000/svg">
      <path d="M 16 62 C 16 32, 42 18, 66 24 C 84 28, 90 48, 86 68 C 80 78, 52 84, 24 76 C 17 73, 16 67, 16 62 Z" fill="#a8591e" stroke="#6b340c" stroke-width="2.2"/>
      <!-- Marbled crust lines -->
      <path d="M 24 44 Q 44 30 68 34 M 28 54 Q 50 40 76 44 M 36 32 L 42 46 M 54 28 L 62 48" stroke="#f0d59c" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="0.72"/>
      <!-- Open end with dough layers & filling -->
      <path d="M 18 61 C 18 46, 36 44, 48 56 C 54 64, 52 78, 36 78 C 22 78, 18 70, 18 61 Z" fill="#edd198" stroke="#8a4b19" stroke-width="2"/>
      <path d="M 24 63 C 24 53, 40 53, 44 63 C 46 70, 32 74, 26 68 C 24 65, 34 60, 37 64" fill="#331d14" stroke="#21100a" stroke-width="2"/>
    </svg>
  `,

  // 3. Mézeskalács (decorated gingerbread tree/star cookie with white royal icing)
  mezeskalacs: `
    <svg viewBox="0 0 100 100" width="60" height="60" xmlns="http://www.w3.org/2000/svg">
      <rect x="43" y="75" width="14" height="14" rx="3" fill="#8f5122" stroke="#633310" stroke-width="2"/>
      <polygon points="50,12 24,42 36,42 18,64 33,64 15,78 85,78 67,64 82,64 64,42 76,42"
               fill="#a8622b" stroke="#6e3a12" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- Royal icing garlands -->
      <path d="M 35 38 Q 50 45 65 38" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
      <path d="M 27 58 Q 50 67 73 58" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
      <path d="M 24 73 Q 50 79 76 73" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="50" cy="24" r="3" fill="#ffffff"/>
      <circle cx="42" cy="50" r="2.5" fill="#d93848"/>
      <circle cx="58" cy="50" r="2.5" fill="#d93848"/>
      <circle cx="50" cy="68" r="2.5" fill="#ffd15c"/>
    </svg>
  `,

  // 4. Mini Habcsók (delicate swirled meringue kiss)
  habcsok: `
    <svg viewBox="0 0 100 100" width="60" height="60" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="78" rx="34" ry="12" fill="#e6dcc8"/>
      <path d="M 20 75 C 18 56, 36 46, 48 20 C 51 14, 54 22, 56 28 C 68 48, 82 56, 80 75 C 76 84, 24 84, 20 75 Z"
            fill="#fffdf8" stroke="#dfd3be" stroke-width="2"/>
      <!-- Swirl ridges -->
      <path d="M 30 75 C 32 58, 44 44, 50 24" fill="none" stroke="#e8decb" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M 50 80 C 52 60, 54 44, 51 24" fill="none" stroke="#e8decb" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M 70 75 C 67 58, 58 44, 53 26" fill="none" stroke="#e8decb" stroke-width="2.5" stroke-linecap="round"/>
    </svg>
  `,

  // 5. Pisztáciás zserbószelet (layered slice: pastry + pistachio/jam layers + dark chocolate top + crushed pistachio)
  zserbo: `
    <svg viewBox="0 0 100 100" width="60" height="60" xmlns="http://www.w3.org/2000/svg">
      <!-- Top glossy dark chocolate glaze (perspective top face) -->
      <polygon points="14,34 44,20 88,30 58,46" fill="#2e150d" stroke="#1a0b06" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M 28 32 Q 46 25 66 30" fill="none" stroke="#6e4232" stroke-width="2.2" stroke-linecap="round" opacity="0.6"/>
      <!-- Crushed pistachio on top -->
      <ellipse cx="42" cy="30" rx="4.5" ry="2.4" fill="#82ad51" transform="rotate(-12 42 30)"/>
      <ellipse cx="56" cy="34" rx="4" ry="2.2" fill="#9bc46a" transform="rotate(15 56 34)"/>
      <circle cx="49" cy="36" r="2.2" fill="#6b963d"/>
      <circle cx="64" cy="29" r="2" fill="#82ad51"/>
      <!-- Front layered face -->
      <polygon points="14,34 58,46 58,82 14,70" fill="#e3bc78" stroke="#8f632b" stroke-width="1.6" stroke-linejoin="round"/>
      <!-- Apricot & pistachio filling layers on front -->
      <polygon points="14,44 58,56 58,61 14,49" fill="#d97a26"/>
      <polygon points="14,53 58,65 58,70 14,58" fill="#7aa649"/>
      <polygon points="14,62 58,74 58,78 14,66" fill="#d97a26"/>
      <!-- Right side layered face -->
      <polygon points="58,46 88,30 88,66 58,82" fill="#cf9f55" stroke="#8f632b" stroke-width="1.6" stroke-linejoin="round"/>
      <polygon points="58,56 88,40 88,45 58,61" fill="#bf6417"/>
      <polygon points="58,65 88,49 88,54 58,70" fill="#658c38"/>
      <polygon points="58,74 88,58 88,62 58,78" fill="#bf6417"/>
      <!-- Chocolate drip edge -->
      <polygon points="14,34 58,46 58,50 14,38" fill="#2e150d"/>
      <polygon points="58,46 88,30 88,34 58,50" fill="#240f08"/>
    </svg>
  `,

  // 6. Sportszeletgolyó fehér csokoládéval és málnával
  sport: `
    <svg viewBox="0 0 100 100" width="60" height="60" xmlns="http://www.w3.org/2000/svg">
      <!-- Mini paper liner -->
      <polygon points="22,60 78,60 70,88 30,88" fill="#1b4735" stroke="#102e22" stroke-width="2"/>
      <path d="M 34 60 L 38 88 M 46 60 L 48 88 M 58 60 L 56 88 M 68 60 L 64 88" stroke="#102e22" stroke-width="1.5"/>
      <!-- White chocolate ball -->
      <circle cx="50" cy="48" r="29" fill="#faf2df" stroke="#d9caa8" stroke-width="2"/>
      <path d="M 30 38 Q 38 25 54 26" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
      <!-- Freeze-dried raspberry crumbles on top -->
      <circle cx="44" cy="27" r="4.2" fill="#c71c47"/>
      <circle cx="55" cy="29" r="3.8" fill="#e03660"/>
      <circle cx="49" cy="35" r="3.4" fill="#b3153c"/>
      <circle cx="38" cy="34" r="2.6" fill="#d92b54"/>
      <circle cx="60" cy="35" r="2.8" fill="#c71c47"/>
      <circle cx="51" cy="24" r="2.4" fill="#eb4971"/>
    </svg>
  `,

  // 7. Étcsokis bark (dark chocolate shard + almonds, pistachio, cranberry)
  et_bark: `
    <svg viewBox="0 0 100 100" width="60" height="60" xmlns="http://www.w3.org/2000/svg">
      <polygon points="16,28 58,15 86,36 78,80 34,85 14,60" fill="#1f0e08"/>
      <polygon points="16,24 58,11 86,32 78,75 34,80 14,55" fill="#3d1e14" stroke="#240f08" stroke-width="2" stroke-linejoin="round"/>
      <!-- Almonds, Pistachio, Cranberries -->
      <ellipse cx="38" cy="36" rx="9" ry="5" fill="#c98e53" stroke="#8a5727" stroke-width="1" transform="rotate(-20 38 36)"/>
      <ellipse cx="62" cy="56" rx="9" ry="5" fill="#c98e53" stroke="#8a5727" stroke-width="1" transform="rotate(30 62 56)"/>
      <ellipse cx="64" cy="34" rx="6.5" ry="4" fill="#85b054" transform="rotate(15 64 34)"/>
      <circle cx="42" cy="60" r="5.5" fill="#9e1b38"/>
      <circle cx="52" cy="44" r="4.5" fill="#82142d"/>
    </svg>
  `,

  // 8. Csokis Thumbprint (cocoa cookie base + cinnamon sugar edge + dark chocolate ganache + pistachio sprinkles)
  thumbprint: `
    <svg viewBox="0 0 100 100" width="60" height="60" xmlns="http://www.w3.org/2000/svg">
      <!-- Cocoa cookie base -->
      <circle cx="50" cy="52" r="38" fill="#3b1f15"/>
      <circle cx="50" cy="49" r="37" fill="#593224" stroke="#3b1f15" stroke-width="2.5"/>
      <!-- Cinnamon sugar sparkle dusting around rim -->
      <g fill="#e6c39c" opacity="0.85">
        <circle cx="24" cy="38" r="1.7"/><circle cx="32" cy="24" r="1.5"/>
        <circle cx="54" cy="18" r="1.8"/><circle cx="72" cy="28" r="1.6"/>
        <circle cx="78" cy="50" r="1.7"/><circle cx="69" cy="70" r="1.6"/>
        <circle cx="46" cy="78" r="1.8"/><circle cx="25" cy="64" r="1.5"/>
      </g>
      <!-- Glossy dark ganache pool -->
      <circle cx="50" cy="49" r="21" fill="#210d07" stroke="#3b1c12" stroke-width="2"/>
      <path d="M 38 43 Q 44 35 55 37" fill="none" stroke="#6e4232" stroke-width="2.8" stroke-linecap="round" opacity="0.65"/>
      <!-- Crushed pistachio topping -->
      <ellipse cx="45" cy="46" rx="4.2" ry="2.6" fill="#82ad51" transform="rotate(-18 45 46)"/>
      <ellipse cx="56" cy="52" rx="4" ry="2.4" fill="#9bc46a" transform="rotate(22 56 52)"/>
      <circle cx="53" cy="42" r="2.6" fill="#6b963d"/>
      <circle cx="46" cy="56" r="2.4" fill="#82ad51"/>
    </svg>
  `
};

// ==========================================================
// 1B. SPECIAL FAMILY BONUS DOG SVGs (+3 EXTRA PONT!)
// ==========================================================
const DOG_SVGS = {
  // Móniék - 1. Fekete-cser tacskó
  tacsko1: `
    <svg viewBox="0 0 100 100" width="60" height="60" xmlns="http://www.w3.org/2000/svg">
      <!-- Tail -->
      <path d="M 80 56 Q 92 48 90 38" fill="none" stroke="#241c1a" stroke-width="5" stroke-linecap="round"/>
      <!-- Short legs -->
      <rect x="34" y="68" width="9" height="16" rx="4" fill="#c98544"/>
      <rect x="64" y="68" width="9" height="16" rx="4" fill="#c98544"/>
      <!-- Long dachshund body -->
      <rect x="26" y="48" width="56" height="24" rx="12" fill="#241c1a"/>
      <ellipse cx="42" cy="64" rx="12" ry="6" fill="#c98544"/>
      <!-- Red festive collar -->
      <rect x="26" y="47" width="8" height="18" rx="3" fill="#b8293b"/>
      <!-- Head & snout -->
      <ellipse cx="26" cy="42" rx="14" ry="12" fill="#241c1a"/>
      <ellipse cx="14" cy="45" rx="9" ry="6" fill="#c98544"/>
      <circle cx="8" cy="43" r="3" fill="#111"/>
      <!-- Floppy ear -->
      <ellipse cx="32" cy="48" rx="7" ry="13" fill="#171211" transform="rotate(-10 32 48)"/>
      <!-- Eye & tan brow -->
      <circle cx="22" cy="39" r="2.5" fill="#fff"/>
      <circle cx="22" cy="39" r="1.4" fill="#111"/>
      <ellipse cx="22" cy="34" rx="3" ry="1.5" fill="#c98544"/>
    </svg>
  `,
  // Móniék - 2. Barna/vörös tacskó
  tacsko2: `
    <svg viewBox="0 0 100 100" width="60" height="60" xmlns="http://www.w3.org/2000/svg">
      <path d="M 80 56 Q 92 46 88 36" fill="none" stroke="#9e4d24" stroke-width="5" stroke-linecap="round"/>
      <rect x="34" y="68" width="9" height="16" rx="4" fill="#823b18"/>
      <rect x="64" y="68" width="9" height="16" rx="4" fill="#823b18"/>
      <rect x="26" y="48" width="56" height="24" rx="12" fill="#a85428"/>
      <rect x="26" y="47" width="8" height="18" rx="3" fill="#1b5e42"/>
      <ellipse cx="26" cy="42" rx="14" ry="12" fill="#a85428"/>
      <ellipse cx="14" cy="45" rx="9" ry="6" fill="#bd693c"/>
      <circle cx="8" cy="43" r="3" fill="#2b140c"/>
      <ellipse cx="32" cy="48" rx="7" ry="13" fill="#7d3614" transform="rotate(-10 32 48)"/>
      <circle cx="22" cy="39" r="2.5" fill="#fff"/>
      <circle cx="22" cy="39" r="1.4" fill="#1a0d08"/>
    </svg>
  `,
  // Apaék - 1. Bichon Frise (fehér, bolyhos kis felhő-kutyus)
  bichon: `
    <svg viewBox="0 0 100 100" width="60" height="60" xmlns="http://www.w3.org/2000/svg">
      <!-- Fluffy cloud body -->
      <g fill="#ffffff" stroke="#e0d6c8" stroke-width="1.8">
        <circle cx="50" cy="68" r="20"/>
        <circle cx="36" cy="70" r="12"/>
        <circle cx="64" cy="70" r="12"/>
        <!-- Fluffy round head & ears -->
        <circle cx="30" cy="44" r="13"/>
        <circle cx="70" cy="44" r="13"/>
        <circle cx="50" cy="36" r="18"/>
        <circle cx="50" cy="44" r="20" stroke="none"/>
      </g>
      <!-- Tiny red Christmas bow -->
      <polygon points="50,19 41,14 41,24" fill="#b8293b"/>
      <polygon points="50,19 59,14 59,24" fill="#b8293b"/>
      <circle cx="50" cy="19" r="2.8" fill="#e6b85c"/>
      <!-- Button eyes & nose -->
      <circle cx="42" cy="42" r="3.4" fill="#1f1715"/>
      <circle cx="58" cy="42" r="3.4" fill="#1f1715"/>
      <circle cx="41" cy="40.8" r="1.1" fill="#fff"/>
      <circle cx="57" cy="40.8" r="1.1" fill="#fff"/>
      <ellipse cx="50" cy="48" rx="4" ry="3" fill="#1f1715"/>
      <path d="M 46 53 Q 50 57 54 53" fill="none" stroke="#3d2c28" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `,
  // Apaék - 2. Nagytestű ázsiai kutyus (Akita / nagy bolyhos arany-krém kutyus)
  azsiai_kutya: `
    <svg viewBox="0 0 100 100" width="60" height="60" xmlns="http://www.w3.org/2000/svg">
      <!-- Curled fluffy tail -->
      <circle cx="76" cy="56" r="14" fill="#d48e48" stroke="#9e6128" stroke-width="2"/>
      <circle cx="74" cy="56" r="7" fill="#faf0dc"/>
      <!-- Sturdy body -->
      <ellipse cx="52" cy="72" rx="28" ry="20" fill="#d48e48" stroke="#9e6128" stroke-width="2"/>
      <ellipse cx="48" cy="75" rx="17" ry="14" fill="#faf0dc"/>
      <!-- Upright triangular ears -->
      <polygon points="28,36 22,12 42,26" fill="#d48e48" stroke="#9e6128" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="68,36 74,12 54,26" fill="#d48e48" stroke="#9e6128" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="29,31 26,18 37,26" fill="#f5d7b5"/>
      <polygon points="67,31 70,18 59,26" fill="#f5d7b5"/>
      <!-- Broad fluffy head -->
      <ellipse cx="48" cy="44" rx="25" ry="21" fill="#d48e48" stroke="#9e6128" stroke-width="2"/>
      <!-- Cream cheeks & muzzle -->
      <ellipse cx="38" cy="50" rx="13" ry="10" fill="#faf0dc"/>
      <ellipse cx="58" cy="50" rx="13" ry="10" fill="#faf0dc"/>
      <ellipse cx="48" cy="52" rx="11" ry="8" fill="#faf0dc"/>
      <!-- Eyes & nose -->
      <circle cx="38" cy="41" r="3" fill="#211612"/>
      <circle cx="58" cy="41" r="3" fill="#211612"/>
      <circle cx="37" cy="40" r="1" fill="#fff"/>
      <circle cx="57" cy="40" r="1" fill="#fff"/>
      <ellipse cx="48" cy="48" rx="4.5" ry="3.2" fill="#211612"/>
      <path d="M 43 54 Q 48 58 53 54" fill="none" stroke="#211612" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `,
  // Itthoni család (Családom) - 1. Szürke-fekete foltos csivava
  csivi_foltos: `
    <svg viewBox="0 0 100 100" width="60" height="60" xmlns="http://www.w3.org/2000/svg">
      <!-- Tiny body -->
      <ellipse cx="50" cy="76" rx="18" ry="15" fill="#9aa0a6" stroke="#4f5459" stroke-width="1.8"/>
      <ellipse cx="58" cy="76" rx="6" ry="5" fill="#222529"/>
      <ellipse cx="50" cy="79" rx="9" ry="8" fill="#d8dde0"/>
      <!-- Red tiny festive collar -->
      <rect x="38" y="61" width="24" height="5" rx="2.5" fill="#b8293b"/>
      <!-- Signature huge Chihuahua ears -->
      <polygon points="34,42 12,14 44,30" fill="#8f959c" stroke="#4f5459" stroke-width="1.8" stroke-linejoin="round"/>
      <polygon points="66,42 88,14 56,30" fill="#8f959c" stroke="#4f5459" stroke-width="1.8" stroke-linejoin="round"/>
      <polygon points="32,38 19,21 41,31" fill="#e6b8c2"/>
      <polygon points="68,38 81,21 59,31" fill="#e6b8c2"/>
      <!-- Apple head with grey-black merle spots -->
      <circle cx="50" cy="45" r="20" fill="#a8aeb5" stroke="#4f5459" stroke-width="1.8"/>
      <ellipse cx="38" cy="39" rx="7" ry="6" fill="#232629"/>
      <circle cx="62" cy="48" r="5.5" fill="#2b2f33"/>
      <circle cx="53" cy="31" r="4" fill="#3a3f45"/>
      <!-- Cute muzzle -->
      <ellipse cx="50" cy="52" rx="8.5" ry="6.5" fill="#e6eaed"/>
      <!-- Big round Chihuahua eyes -->
      <circle cx="41" cy="44" r="4.2" fill="#181615"/>
      <circle cx="59" cy="44" r="4.2" fill="#181615"/>
      <circle cx="39.8" cy="42.5" r="1.4" fill="#fff"/>
      <circle cx="57.8" cy="42.5" r="1.4" fill="#fff"/>
      <ellipse cx="50" cy="50" rx="3.4" ry="2.4" fill="#181615"/>
      <path d="M 46.5 54.5 Q 50 57.5 53.5 54.5" fill="none" stroke="#222" stroke-width="1.8" stroke-linecap="round"/>
    </svg>
  `,
  // Itthoni család (Családom) - 2. Zsemle-barna csivava
  csivi_zsemle: `
    <svg viewBox="0 0 100 100" width="60" height="60" xmlns="http://www.w3.org/2000/svg">
      <!-- Tiny body -->
      <ellipse cx="50" cy="76" rx="18" ry="15" fill="#d9a566" stroke="#9e6d34" stroke-width="1.8"/>
      <ellipse cx="50" cy="79" rx="10" ry="8" fill="#f7e7cc"/>
      <!-- Pine green tiny festive collar -->
      <rect x="38" y="61" width="24" height="5" rx="2.5" fill="#1b5e42"/>
      <!-- Signature huge Chihuahua ears -->
      <polygon points="34,42 12,14 44,30" fill="#cfa063" stroke="#9e6d34" stroke-width="1.8" stroke-linejoin="round"/>
      <polygon points="66,42 88,14 56,30" fill="#cfa063" stroke="#9e6d34" stroke-width="1.8" stroke-linejoin="round"/>
      <polygon points="32,38 19,21 41,31" fill="#f0c4c8"/>
      <polygon points="68,38 81,21 59,31" fill="#f0c4c8"/>
      <!-- Warm biscuit-brown apple head -->
      <circle cx="50" cy="45" r="20" fill="#dfb074" stroke="#9e6d34" stroke-width="1.8"/>
      <ellipse cx="50" cy="52" rx="8.5" ry="6.5" fill="#f7e7cc"/>
      <!-- Big round Chihuahua eyes -->
      <circle cx="41" cy="44" r="4.2" fill="#1f140e"/>
      <circle cx="59" cy="44" r="4.2" fill="#1f140e"/>
      <circle cx="39.8" cy="42.5" r="1.4" fill="#fff"/>
      <circle cx="57.8" cy="42.5" r="1.4" fill="#fff"/>
      <ellipse cx="50" cy="50" rx="3.4" ry="2.4" fill="#2b1910"/>
      <path d="M 46.5 54.5 Q 50 57.5 53.5 54.5" fill="none" stroke="#3b2316" stroke-width="1.8" stroke-linecap="round"/>
    </svg>
  `
};

// ==========================================================
// 2. DATA & MODES CONFIGURATION
// ==========================================================

const BOX_COOKIES = [
  // HAGYOMÁNYOS DOBOZ
  { id: 'linzer', box: 'traditional', name: 'Klasszikus Linzer', desc: 'Omlós vajas-citromhéjas linzerkarika barack- vagy málnalekvárral, porcukorral.', rating: 0, seniorLiked: false },
  { id: 'bejgli', box: 'traditional', name: 'Mini Bejgli Válogatás', desc: 'Mákos, diós és rumos gesztenyés mini bejgli falatkák vegyesen.', rating: 0, seniorLiked: false },
  { id: 'mezeskalacs', box: 'traditional', name: 'Mézeskalács', desc: 'Fűszeres, illatos, kézzel díszített karácsonyi mézeskalács.', rating: 0, seniorLiked: false },
  { id: 'habcsok', box: 'traditional', name: 'Mini Habcsók', desc: 'Könnyű, roppanós vaníliás-citromos habrózsák.', rating: 0, seniorLiked: false },
  // MODERN DOBOZ
  { id: 'zserbo', box: 'deluxe', name: 'Pisztáciás Zserbószelet', desc: 'Réteges, omlós pisztáciás-baracklekváros zserbószelet étcsokoládé mázzal és pisztáciával.', rating: 0, seniorLiked: false },
  { id: 'sport', box: 'deluxe', name: 'Sportszeletgolyó', desc: 'Kakaós-rumos kekszgolyó fehér csokoládéval bevonva, liofilizált málnával.', rating: 0, seniorLiked: false },
  { id: 'et_bark', box: 'deluxe', name: 'Étcsokis Bark', desc: 'Étcsokoládé tábla pörkölt mandulával, pisztáciával és aszalt vörös áfonyával.', rating: 0, seniorLiked: false },
  { id: 'thumbprint', box: 'deluxe', name: 'Csokis Thumbprint', desc: 'Kakaós alapú keksz fahéjas cukorban, étcsoki ganache töltelékkel és pisztácia szórással.', rating: 0, seniorLiked: false }
];

const BUILDER_OPTIONS = {
  shapes: [
    { id: 'keksz', label: 'Omlós keksz / Linzer' },
    { id: 'golyo', label: 'Csokigolyó / Trüffel' },
    { id: 'szelet', label: 'Réteges szelet' },
    { id: 'kosarka', label: 'Töltött keksz / Thumbprint' },
    { id: 'csillag', label: 'Karácsonyi csillag' }
  ],
  doughs: [
    { id: 'darkchoco', label: 'Kakaós-csokis', color: '#4d291d', border: '#2b140c' },
    { id: 'vanilla', label: 'Vajas-vaníliás', color: '#e3be78', border: '#b38942' },
    { id: 'pistachio', label: 'Pisztáciás', color: '#82a858', border: '#547332' },
    { id: 'gingerbread', label: 'Fűszeres mézes', color: '#a8622b', border: '#6e3a12' },
    { id: 'walnut', label: 'Diós-mákos', color: '#8c694a', border: '#593f28' }
  ],
  icings: [
    { id: 'darkganache', label: 'Étcsoki máz / ganache', color: '#2b130b' },
    { id: 'white', label: 'Fehér csoki', color: '#faf2df' },
    { id: 'raspberry', label: 'Málnalekvár / Ruby', color: '#c7264e' },
    { id: 'pistachiocream', label: 'Pisztáciakrém', color: '#6c9c4a' },
    { id: 'cinnamon', label: 'Fahéjas porcukor', color: '#e8d5b7' }
  ],
  toppings: [
    { id: 'pistachio_bits', label: 'Aprított pisztácia' },
    { id: 'freezeberry', label: 'Liofilizált málna' },
    { id: 'almond_bits', label: 'Pörkölt mandula / dió' },
    { id: 'golddust', label: 'Ehető arany' },
    { id: 'chocodrops', label: 'Csokicseppek' }
  ],
  dietary: [
    { id: 'cukormentes', label: 'Cukormentes' },
    { id: 'laktozmentes', label: 'Laktózmentes' },
    { id: 'glutenmentes', label: 'Gluténmentes' },
    { id: 'tejmentes', label: 'Tejmentes / Vegán' },
    { id: 'diomentes', label: 'Dió- és magmentes' }
  ]
};

const GAME_DIFFICULTIES = {
  lassu: { label: 'Lassú', spawnMs: 760, baseSpeed: 1.7, randSpeed: 1.0 },
  kozepes: { label: 'Közepes', spawnMs: 540, baseSpeed: 2.9, randSpeed: 1.8 },
  gyors: { label: 'Gyors', spawnMs: 360, baseSpeed: 4.5, randSpeed: 2.6 }
};

const state = {
  familyName: 'Kovács',
  mode: 'classic', // 'classic' | 'senior' | 'gyerek'
  activeBox: 'traditional',
  shape: 'keksz',
  dough: 'darkchoco',
  icing: 'white',
  topping: 'pistachio_bits',
  dietary: [],
  secret: 'Ünnepi nyugalom és egy csésze forró tea',
  customCookieName: 'A Kovács Család Ünnepi Válogatása',
  gameDifficulty: 'kozepes',
  gameBestScore: 0,
  gameBestDiff: 'Közepes'
};

function getGameConfig() {
  const fn = state.familyName.toLowerCase();
  if (fn.includes('járó') || fn.includes('kis-szalai') || fn.includes('móni')) {
    return {
      enabled: true,
      bonusDogs: ['tacsko1', 'tacsko2'],
      title: 'Karácsonyi Süti- & Tacskó-Kapó',
      desc: 'Koppints a hulló sütikre (+1 pont), a 2 tacskó pedig +3 EXTRA pontot ér! A brokkolira ne nyomj! 🥦',
      icon: '🐾🍪'
    };
  }
  if (fn.includes('puklér') || fn.includes('apa') || fn.includes('apuká')) {
    return {
      enabled: true,
      bonusDogs: ['bichon', 'azsiai_kutya'],
      title: 'Karácsonyi Süti- & Kutyus-Kapó',
      desc: 'Koppints a hulló sütikre (+1 pont), a Bichon és a nagy ázsiai kutyus pedig +3 EXTRA pontot ér! A brokkolira ne nyomj! 🥦',
      icon: '🐾🍪'
    };
  }
  if (fn === 'családom' || fn.includes('otthon') || fn.includes('anya')) {
    return {
      enabled: true,
      bonusDogs: ['csivi_foltos', 'csivi_zsemle'],
      title: 'Karácsonyi Süti- & Csivi-Kapó',
      desc: 'Koppints a hulló sütikre (+1 pont), a két kis csivi (foltos és zsemle) pedig +3 EXTRA pontot ér! A brokkolira ne nyomj! 🥦',
      icon: '🐾🍪'
    };
  }
  if (state.mode === 'gyerek') {
    return {
      enabled: true,
      bonusDogs: [],
      title: '🎮 Manó Süti-Kapó Játék!',
      desc: 'Válassz sebességet (Lassú / Közepes / Gyors), és koppints a hulló sütikre! A brokkolira ne nyomj! 🥦',
      icon: '🎅🍪'
    };
  }
  return { enabled: false, bonusDogs: [], title: '', desc: '', icon: '🍪' };
}

// ==========================================================
// 3. INITIALIZATION & MODE SWITCHING
// ==========================================================

document.addEventListener('DOMContentLoaded', () => {
  initSnow();
  initFromUrl();
  applyMode(state.mode);
  bindEvents();
  window.addEventListener('resize', scaleCertificatePreview);
});

function initFromUrl() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('demo') === '0') {
    document.getElementById('demo-bar').classList.add('hidden');
  }
  const urlFamily = params.get('csalad');
  const urlMode = params.get('mod');

  if (urlFamily && urlFamily.trim() !== '') {
    state.familyName = urlFamily.trim();
    document.getElementById('demo-family-input').value = state.familyName;
  }
  if (urlMode && ['classic', 'senior', 'gyerek'].includes(urlMode)) {
    state.mode = urlMode;
  }
}

function formatFamilyHeading(name) {
  const lower = name.toLowerCase();
  if (lower.includes('család') || lower === 'családom') {
    return `<span class="highlight-family" id="family-name-display">${name}</span>`;
  }
  return `<span class="highlight-family" id="family-name-display">${name}</span> Család`;
}

function setFamilyName(name) {
  state.familyName = name;
  const disp = document.getElementById('family-name-display');
  if (disp) disp.textContent = name;
  document.querySelectorAll('.family-inline, .senior-family-name').forEach(el => {
    el.textContent = name;
  });
  const nameInput = document.getElementById('cookie-custom-name');
  const isCsaladom = name.toLowerCase() === 'családom';
  nameInput.value = state.mode === 'gyerek'
    ? `A ${name} Család Manó-Sütije`
    : (isCsaladom ? `A Családom Ünnepi Kreációja` : `A ${name} Család Ünnepi Kreációja`);
  state.customCookieName = nameInput.value;
  updateLiveCookiePreview();
}

function applyMode(mode) {
  state.mode = mode;
  document.body.classList.remove('mode-classic', 'mode-senior', 'mode-gyerek');
  document.body.classList.add(`mode-${mode}`);

  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mode === mode);
  });

  const seniorView = document.getElementById('senior-single-page');
  const standardView = document.getElementById('standard-app');

  if (mode === 'senior') {
    seniorView.classList.remove('hidden');
    standardView.classList.add('hidden');
    document.querySelectorAll('.senior-family-name').forEach(el => el.textContent = state.familyName);
    renderSeniorPage();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  // Classic or Kids
  seniorView.classList.add('hidden');
  standardView.classList.remove('hidden');

  const gameCfg = getGameConfig();
  document.body.classList.toggle('has-game', gameCfg.enabled);
  if (gameCfg.enabled) {
    document.getElementById('game-section-title').textContent = gameCfg.title;
    document.getElementById('game-section-desc').textContent = gameCfg.desc;
    document.getElementById('game-overlay-icon').textContent = gameCfg.icon;
  }

  if (mode === 'gyerek') {
    document.getElementById('hero-badge').textContent = '🎅 MANÓ SÜTIMŰHELY & JÁTÉK • 2026';
    document.getElementById('hero-title').innerHTML = `Sziasztok,<br>${formatFamilyHeading(state.familyName)}! 🎄`;
    document.getElementById('hero-subtitle').textContent = 'Két süteményes doboz (Hagyományos és Modern) érkezett! Kóstoljátok meg őket, játsszatok a Süti-Kapóval, és tervezzetek egy új sütit — jövőre az egyik bekerül a csomagba!';
    document.getElementById('step-label-1').textContent = 'Kóstoló';
    document.getElementById('step-num-game').textContent = '🎮';
    document.getElementById('step-num-2').textContent = '3';
    document.getElementById('step-label-2').textContent = 'Sütitervező';
    document.getElementById('step-num-3').textContent = '4';
    document.getElementById('step-label-3').textContent = 'Oklevél';
    document.getElementById('s1-title').textContent = '1. Süti-Kóstoló! 🍪⭐';
    document.getElementById('s1-desc').textContent = 'Kóstoljátok meg a Hagyományos és a Modern dobozt, és adjatok csillagokat!';
    document.getElementById('to-next-after-1-btn').textContent = 'Irány a Süti-Kapó Játék! 🎮';
    document.getElementById('to-step-2-from-game-btn').textContent = 'Sütitervező! 🍪';
    document.getElementById('s2-title').textContent = 'Sütitervezés — Jövőre az egyik bekerül a csomagba!';
    document.getElementById('secret-label').textContent = '6. Családi összetevő ✨';
    document.getElementById('name-label').textContent = '7. Mi legyen a sütitek neve?';
    document.getElementById('to-step-3-btn').textContent = 'Oklevél elkészítése! 🎉';
    document.getElementById('cert-kicker').textContent = '★ KARÁCSONYI SÜTIMŰHELY • 2026 ★';
    document.getElementById('cert-title').textContent = 'Kis Cukrász Oklevél';
    document.getElementById('seal-top').textContent = 'SZUPER';
    document.getElementById('seal-mid').textContent = 'KIS SÉF';
  } else {
    // Classic Elegant
    document.getElementById('hero-badge').textContent = 'ÜNNEPI SÜTEMÉNYVÁLOGATÁS • 2026';
    document.getElementById('hero-title').innerHTML = `Boldog Karácsonyt,<br>${formatFamilyHeading(state.familyName)}`;
    document.getElementById('hero-subtitle').textContent = 'Két kézzel készült válogatás — Hagyományos és Modern doboz — vár rátok. Kóstoljátok végig a süteményeket, pontozzátok őket, majd tervezzetek egy új sütit — jövőre az egyik bekerül a csomagba!';
    document.getElementById('step-label-1').textContent = 'Kóstolás';
    document.getElementById('step-num-game').textContent = '2';
    document.getElementById('step-num-2').textContent = gameCfg.enabled ? '3' : '2';
    document.getElementById('step-label-2').textContent = 'Sütitervezés';
    document.getElementById('step-num-3').textContent = gameCfg.enabled ? '4' : '3';
    document.getElementById('step-label-3').textContent = 'Oklevél';
    document.getElementById('s1-title').textContent = 'A két doboz kóstolása';
    document.getElementById('s1-desc').textContent = 'Válasszatok dobozt (Hagyományos vagy Modern), és értékeljétek a süteményeket.';
    document.getElementById('to-next-after-1-btn').textContent = gameCfg.enabled ? 'Tovább a minijátékhoz →' : 'Tovább a sütitervezéshez →';
    document.getElementById('to-step-2-from-game-btn').textContent = 'Tovább a sütitervezéshez →';
    document.getElementById('s2-title').textContent = 'Sütitervezés — Jövőre az egyik bekerül a csomagba!';
    document.getElementById('secret-label').textContent = '6. Családi összetevő';
    document.getElementById('name-label').textContent = '7. A sütemény elnevezése';
    document.getElementById('to-step-3-btn').textContent = 'Oklevél elkészítése';
    document.getElementById('cert-kicker').textContent = 'KARÁCSONYI SÜTEMÉNYVÁLOGATÁS • 2026';
    document.getElementById('cert-title').textContent = 'Kóstolói Oklevél & Sütiterv';
    document.getElementById('seal-top').textContent = 'KÉZZEL KÉSZÜLT';
    document.getElementById('seal-mid').textContent = 'VÁLOGATÁS';
  }

  setFamilyName(state.familyName);
  renderRatingCards();
  renderBuilderControls();
  updateLiveCookiePreview();
  goToStep('1');
}

// ==========================================================
// 4. SENIOR SINGLE-PAGE RENDERER (NO SUBPAGES!)
// ==========================================================

function renderSeniorPage() {
  const tradWrap = document.getElementById('senior-list-traditional');
  const delWrap = document.getElementById('senior-list-deluxe');

  const makeCard = c => `
    <div class="senior-card">
      <div class="senior-card-top">
        <div class="senior-svg-box">${COOKIE_SVGS[c.id]}</div>
        <div>
          <h3>${c.name}</h3>
        </div>
      </div>
      <p>${c.desc}</p>
      <button type="button" class="senior-like-btn ${c.seniorLiked ? 'liked' : ''}" data-id="${c.id}">
        ${c.seniorLiked ? '❤️ Ez nagyon ízlett!' : '🤍 Bejelölöm kedvencnek'}
      </button>
    </div>
  `;

  tradWrap.innerHTML = BOX_COOKIES.filter(c => c.box === 'traditional').map(makeCard).join('');
  delWrap.innerHTML = BOX_COOKIES.filter(c => c.box === 'deluxe').map(makeCard).join('');

  document.querySelectorAll('.senior-like-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = BOX_COOKIES.find(c => c.id === btn.dataset.id);
      if (item) {
        item.seniorLiked = !item.seniorLiked;
        item.rating = item.seniorLiked ? 5 : 4;
        renderSeniorPage();
      }
    });
  });
}

// ==========================================================
// 5. CLASSIC & KIDS RATING CARDS
// ==========================================================

function renderRatingCards() {
  const container = document.getElementById('cookies-rating-list');
  const banner = document.getElementById('box-banner-text');

  if (state.activeBox === 'traditional') {
    banner.textContent = 'Hagyományos doboz: klasszikus linzer, mákos-diós-gesztenyés mini bejgli, fűszeres mézeskalács és mini habcsók.';
  } else {
    banner.textContent = 'Modern doboz: pisztáciás zserbószelet, málnás-fehércsokis sportszeletgolyó, étcsokis bark és kakaós-pisztáciás thumbprint. Hűtve tárolandó.';
  }

  const visible = BOX_COOKIES.filter(c => c.box === state.activeBox);

  container.innerHTML = visible.map(c => {
    let starsHtml = '';
    for (let i = 1; i <= 5; i++) {
      const filled = i <= c.rating;
      starsHtml += `<button type="button" class="star-btn ${filled ? 'active' : ''}" data-id="${c.id}" data-val="${i}" aria-label="${i} csillag">${filled ? '★' : '☆'}</button>`;
    }
    const promptText = c.rating > 0
      ? `${c.rating} / 5 csillag ✓`
      : (state.mode === 'gyerek' ? 'Hány csillagot adsz? Koppints!' : 'Értékelés — válassz csillagot (1–5):');

    return `
      <div class="cookie-rate-card">
        <div class="cookie-card-head">
          <div class="cookie-illustration">${COOKIE_SVGS[c.id]}</div>
          <div class="cookie-card-meta">
            <h3>${c.name}</h3>
            <p>${c.desc}</p>
          </div>
        </div>
        <div class="cookie-card-controls">
          <div class="rate-prompt ${c.rating > 0 ? 'rated' : ''}">${promptText}</div>
          <div class="stars-row">${starsHtml}</div>
        </div>
      </div>
    `;
  }).join('');

  container.querySelectorAll('.star-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = BOX_COOKIES.find(c => c.id === btn.dataset.id);
      if (item) {
        item.rating = parseInt(btn.dataset.val, 10);
        renderRatingCards();
      }
    });
  });
}

// ==========================================================
// 6. KIDS MINI-GAME: MANÓ SÜTI-KAPÓ
// ==========================================================

let gameTimerId = null;
let gameSpawnId = null;
let currentScore = 0;
let timeLeft = 20;

function startKidsGame() {
  const arena = document.getElementById('game-arena');
  const overlay = document.getElementById('game-overlay');
  overlay.classList.add('hidden');
  arena.querySelectorAll('.falling-item, .pop-score').forEach(el => el.remove());

  const diff = GAME_DIFFICULTIES[state.gameDifficulty] || GAME_DIFFICULTIES.kozepes;
  const gameCfg = getGameConfig();

  currentScore = 0;
  timeLeft = 20;
  document.getElementById('game-score').textContent = '0';
  document.getElementById('game-time').textContent = '20';

  const cookieKeys = Object.keys(COOKIE_SVGS);

  clearInterval(gameTimerId);
  clearInterval(gameSpawnId);

  gameSpawnId = setInterval(() => {
    const item = document.createElement('div');
    item.className = 'falling-item';
    const roll = Math.random();
    const isBad = roll < 0.18;
    const isBonusDog = !isBad && gameCfg.bonusDogs.length > 0 && roll < 0.38; // 20% chance for family bonus dog!

    const maxLeft = Math.max(20, arena.clientWidth - 70);
    item.style.left = `${Math.floor(Math.random() * maxLeft)}px`;

    if (isBad) {
      item.textContent = '🥦';
    } else if (isBonusDog) {
      const dogKey = gameCfg.bonusDogs[Math.floor(Math.random() * gameCfg.bonusDogs.length)];
      item.innerHTML = DOG_SVGS[dogKey];
      item.style.width = '68px';
      item.style.height = '68px';
    } else {
      const key = cookieKeys[Math.floor(Math.random() * cookieKeys.length)];
      item.innerHTML = COOKIE_SVGS[key];
    }

    arena.appendChild(item);

    let y = -64;
    const speed = diff.baseSpeed + Math.random() * diff.randSpeed + (isBonusDog ? 0.45 : 0);
    const fallStep = () => {
      if (!item.parentNode) return;
      y += speed;
      item.style.top = `${y}px`;
      if (y > arena.clientHeight + 10) {
        item.remove();
      } else {
        requestAnimationFrame(fallStep);
      }
    };
    requestAnimationFrame(fallStep);

    const catchHandler = e => {
      e.preventDefault();
      if (!item.parentNode) return;
      const pop = document.createElement('div');
      pop.className = `pop-score ${isBad ? 'bad' : (isBonusDog ? 'bonus' : '')}`;
      pop.style.left = item.style.left;
      pop.style.top = item.style.top;
      if (isBad) {
        currentScore = Math.max(0, currentScore - 2);
        pop.textContent = '-2 🥦';
      } else if (isBonusDog) {
        currentScore += 3;
        pop.textContent = '+3 🐾';
      } else {
        currentScore += 1;
        pop.textContent = '+1 🍪';
      }
      document.getElementById('game-score').textContent = currentScore;
      arena.appendChild(pop);
      setTimeout(() => pop.remove(), 600);
      item.remove();
    };

    item.addEventListener('pointerdown', catchHandler);
  }, diff.spawnMs);

  gameTimerId = setInterval(() => {
    timeLeft -= 1;
    document.getElementById('game-time').textContent = timeLeft;
    if (timeLeft <= 0) {
      stopKidsGame(true);
    }
  }, 1000);
}

function stopKidsGame(finished) {
  clearInterval(gameTimerId);
  clearInterval(gameSpawnId);
  const arena = document.getElementById('game-arena');
  arena.querySelectorAll('.falling-item').forEach(el => el.remove());

  if (finished) {
    const diffLabel = (GAME_DIFFICULTIES[state.gameDifficulty] || GAME_DIFFICULTIES.kozepes).label;
    if (currentScore >= state.gameBestScore) {
      state.gameBestScore = currentScore;
      state.gameBestDiff = diffLabel;
    }
    const overlay = document.getElementById('game-overlay');
    document.getElementById('game-overlay-title').textContent = `Szuper! ${currentScore} pont (${diffLabel})`;
    document.getElementById('game-overlay-desc').textContent = `Rekord: ${state.gameBestScore} pont (${state.gameBestDiff}) — rákerül az Okleveledre is! Próbáld ki más sebességen is!`;
    document.getElementById('start-game-btn').textContent = 'Új menet';
    overlay.classList.remove('hidden');
    if (typeof confetti === 'function') {
      confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
    }
  }
}

// ==========================================================
// 7. COOKIE CREATOR & LIVE SVG
// ==========================================================

function renderBuilderControls() {
  const mkPills = (id, list, group, withColor) => {
    document.getElementById(id).innerHTML = list.map(item => `
      <button type="button" class="pill-btn ${state[group] === item.id ? 'active' : ''}" data-group="${group}" data-val="${item.id}">
        ${withColor ? `<span class="color-dot" style="background:${item.color === 'transparent' ? '#555' : item.color}"></span>` : ''}
        ${item.label}
      </button>
    `).join('');
  };

  mkPills('opt-shape', BUILDER_OPTIONS.shapes, 'shape', false);
  mkPills('opt-dough', BUILDER_OPTIONS.doughs, 'dough', true);
  mkPills('opt-icing', BUILDER_OPTIONS.icings, 'icing', true);
  mkPills('opt-topping', BUILDER_OPTIONS.toppings, 'topping', false);

  // Multi-select dietary pills
  document.getElementById('opt-dietary').innerHTML = BUILDER_OPTIONS.dietary.map(item => `
    <button type="button" class="pill-btn dietary-pill ${state.dietary.includes(item.id) ? 'active' : ''}" data-diet="${item.id}">
      ${item.label}
    </button>
  `).join('');

  document.querySelectorAll('.pill-btn:not(.dietary-pill)').forEach(btn => {
    btn.addEventListener('click', () => {
      state[btn.dataset.group] = btn.dataset.val;
      renderBuilderControls();
      const stage = document.getElementById('live-cookie-stage');
      stage.classList.remove('pop');
      void stage.offsetWidth;
      stage.classList.add('pop');
      updateLiveCookiePreview();
    });
  });

  document.querySelectorAll('.dietary-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.diet;
      if (state.dietary.includes(id)) {
        state.dietary = state.dietary.filter(x => x !== id);
      } else {
        state.dietary.push(id);
      }
      renderBuilderControls();
      updateLiveCookiePreview();
    });
  });
}

function generateCookieSVG() {
  const doughObj = BUILDER_OPTIONS.doughs.find(d => d.id === state.dough) || BUILDER_OPTIONS.doughs[0];
  const icingObj = BUILDER_OPTIONS.icings.find(i => i.id === state.icing) || BUILDER_OPTIONS.icings[0];

  let baseSvg = '';
  let toppingCoords = [[100, 74], [80, 96], [120, 96], [96, 120], [114, 82], [76, 114], [122, 116]];

  if (state.shape === 'golyo') {
    // Realistic & cute truffle ball in a festive mini paper cup
    baseSvg = `
      <polygon points="44,118 156,118 140,174 60,174" fill="#7a1726" stroke="#4f0d17" stroke-width="4"/>
      <path d="M 68 118 L 76 174 M 92 118 L 96 174 M 116 118 L 112 174 M 136 118 L 128 174" stroke="#570f1a" stroke-width="2.5"/>
      <circle cx="100" cy="96" r="56" fill="${icingObj.color}" stroke="${doughObj.border}" stroke-width="4"/>
      <path d="M 62 72 Q 78 48 108 50" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.32"/>
      <!-- Little bite peek showing dough color inside? No, sleek whole truffle + drizzle -->
      <path d="M 52 94 Q 100 78 148 96" fill="none" stroke="${doughObj.color}" stroke-width="5" stroke-linecap="round" opacity="0.65"/>
    `;
    toppingCoords = [[86, 60], [104, 58], [116, 68], [94, 74], [108, 76], [78, 72]];
  } else if (state.shape === 'szelet') {
    // Realistic & cute layered slice (Zserbó / cake bar style)
    baseSvg = `
      <!-- Top glaze -->
      <polygon points="28,68 88,40 176,60 116,92" fill="${icingObj.color}" stroke="${doughObj.border}" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Front layered face -->
      <polygon points="28,68 116,92 116,162 28,138" fill="${doughObj.color}" stroke="${doughObj.border}" stroke-width="3.5" stroke-linejoin="round"/>
      <polygon points="28,90 116,114 116,124 28,100" fill="${icingObj.color}" opacity="0.88"/>
      <polygon points="28,112 116,136 116,146 28,122" fill="${icingObj.color}" opacity="0.72"/>
      <!-- Side layered face -->
      <polygon points="116,92 176,60 176,130 116,162" fill="${doughObj.border}" stroke="${doughObj.border}" stroke-width="3.5" stroke-linejoin="round"/>
      <polygon points="116,114 176,82 176,92 116,124" fill="${icingObj.color}" opacity="0.78"/>
      <polygon points="116,136 176,104 176,114 116,146" fill="${icingObj.color}" opacity="0.62"/>
    `;
    toppingCoords = [[86, 62], [110, 68], [132, 60], [98, 74], [120, 76], [74, 68]];
  } else if (state.shape === 'kosarka') {
    // Realistic & cute filled thumbprint / tartlet cookie
    baseSvg = `
      <circle cx="100" cy="106" r="72" fill="${doughObj.border}"/>
      <circle cx="100" cy="100" r="70" fill="${doughObj.color}" stroke="${doughObj.border}" stroke-width="4.5"/>
      <circle cx="100" cy="100" r="58" fill="none" stroke="#ffffff" stroke-width="2" stroke-dasharray="6 7" opacity="0.3"/>
      <circle cx="100" cy="100" r="42" fill="${icingObj.color}" stroke="${doughObj.border}" stroke-width="3"/>
      <path d="M 76 86 Q 88 70 112 74" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.35"/>
    `;
    toppingCoords = [[88, 92], [112, 94], [100, 108], [92, 114], [108, 84], [100, 96]];
  } else if (state.shape === 'csillag') {
    // Cute classic Christmas star cookie
    baseSvg = `
      <polygon points="100,18 124,70 180,76 138,114 150,170 100,142 50,170 62,114 20,76 76,70" fill="${doughObj.color}" stroke="${doughObj.border}" stroke-width="5" stroke-linejoin="round" />
      <polygon points="100,36 117,75 160,80 128,108 137,149 100,128 63,149 72,108 40,80 83,75" fill="${icingObj.color}" opacity="0.92" stroke="${icingObj.color}" stroke-width="4" stroke-linejoin="round" />
    `;
  } else {
    // 'keksz': Scalloped Linzer / Artisan cookie
    baseSvg = `
      <circle cx="100" cy="105" r="74" fill="${doughObj.border}"/>
      <g fill="${doughObj.color}" stroke="${doughObj.border}" stroke-width="3.5">
        <circle cx="100" cy="34" r="20"/><circle cx="146" cy="52" r="20"/>
        <circle cx="166" cy="98" r="20"/><circle cx="148" cy="144" r="20"/>
        <circle cx="102" cy="164" r="20"/><circle cx="54" cy="146" r="20"/>
        <circle cx="34" cy="100" r="20"/><circle cx="52" cy="52" r="20"/>
        <circle cx="100" cy="100" r="66" stroke="none"/>
      </g>
      <circle cx="100" cy="100" r="40" fill="${icingObj.color}" stroke="${doughObj.border}" stroke-width="2.5"/>
    `;
    toppingCoords = [[86, 90], [114, 92], [100, 110], [92, 116], [108, 84], [100, 98]];
  }

  let toppingsSvg = '';
  if (state.topping === 'pistachio_bits') {
    toppingsSvg = toppingCoords.map((c, i) => `<ellipse cx="${c[0]}" cy="${c[1]}" rx="7" ry="4" fill="${i%2===0 ? '#82ad51' : '#9bc46a'}" stroke="#547332" stroke-width="1" transform="rotate(${(i*35)%180} ${c[0]} ${c[1]})"/>`).join('');
  } else if (state.topping === 'freezeberry') {
    toppingsSvg = toppingCoords.map((c, i) => `<circle cx="${c[0]}" cy="${c[1]}" r="${i%2===0 ? 6.5 : 5}" fill="${i%2===0 ? '#c71c47' : '#e63963'}"/>`).join('');
  } else if (state.topping === 'almond_bits') {
    toppingsSvg = toppingCoords.map((c, i) => `<ellipse cx="${c[0]}" cy="${c[1]}" rx="8" ry="4.5" fill="#d49a5e" stroke="#8a5727" stroke-width="1.2" transform="rotate(${(i*42)%180} ${c[0]} ${c[1]})"/>`).join('');
  } else if (state.topping === 'golddust') {
    toppingsSvg = toppingCoords.map((c, i) => {
      const sz = i % 2 === 0 ? 7 : 5;
      return `<polygon points="${c[0]},${c[1]-sz} ${c[0]+2},${c[1]-2} ${c[0]+sz},${c[1]} ${c[0]+2},${c[1]+2} ${c[0]},${c[1]+sz} ${c[0]-2},${c[1]+2} ${c[0]-sz},${c[1]} ${c[0]-2},${c[1]-2}" fill="#e6c15c" stroke="#9e761e" stroke-width="0.7"/>`;
    }).join('');
  } else if (state.topping === 'chocodrops') {
    toppingsSvg = toppingCoords.map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="6" fill="#2d140a"/><circle cx="${c[0]-2}" cy="${c[1]-2}" r="1.8" fill="#6b3e26"/>`).join('');
  }

  return `<svg viewBox="0 0 200 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">${baseSvg}${toppingsSvg}</svg>`;
}

function updateLiveCookiePreview() {
  document.getElementById('live-cookie-stage').innerHTML = generateCookieSVG();
  document.getElementById('live-cookie-title').textContent = state.customCookieName;
  const s = BUILDER_OPTIONS.shapes.find(x => x.id === state.shape)?.label;
  const d = BUILDER_OPTIONS.doughs.find(x => x.id === state.dough)?.label;
  const i = BUILDER_OPTIONS.icings.find(x => x.id === state.icing)?.label;
  const t = BUILDER_OPTIONS.toppings.find(x => x.id === state.topping)?.label;
  document.getElementById('live-cookie-specs').textContent = `${s} • ${d} • ${i} • ${t}`;
}

// ==========================================================
// 8. CERTIFICATE POPULATE, MOBILE SCALING & EXPORT
// ==========================================================

function populateCertificate() {
  const lower = state.familyName.toLowerCase();
  document.getElementById('cert-family').textContent = (lower.includes('család') || lower === 'családom')
    ? state.familyName
    : `${state.familyName} Család`;
  document.getElementById('cert-svg-container').innerHTML = generateCookieSVG();
  document.getElementById('cert-cookie-name').textContent = `„${state.customCookieName}”`;

  const gameBadge = document.getElementById('cert-game-badge');
  if (getGameConfig().enabled && state.gameBestScore > 0) {
    gameBadge.textContent = `Játék Rekord: ${state.gameBestScore} pont (${state.gameBestDiff})`;
    gameBadge.classList.remove('hidden');
  } else {
    gameBadge.classList.add('hidden');
  }

  const s = BUILDER_OPTIONS.shapes.find(x => x.id === state.shape)?.label;
  const d = BUILDER_OPTIONS.doughs.find(x => x.id === state.dough)?.label;
  const i = BUILDER_OPTIONS.icings.find(x => x.id === state.icing)?.label;
  const t = BUILDER_OPTIONS.toppings.find(x => x.id === state.topping)?.label;

  const dietLabels = state.dietary
    .map(id => BUILDER_OPTIONS.dietary.find(x => x.id === id)?.label)
    .filter(Boolean);
  const dietLine = dietLabels.length > 0
    ? `<li><strong>Különleges igények:</strong> ${dietLabels.join(', ')}</li>`
    : '';

  document.getElementById('cert-recipe-list').innerHTML = `
    <li><strong>Forma & Alap:</strong> ${s}, ${d} tésztából</li>
    <li><strong>Bevonat & Díszítés:</strong> ${i}, tetején ${t}</li>
    ${dietLine}
    <li><strong>Családi összetevő:</strong> <em>${state.secret}</em></li>
  `;

  const bestTrad = [...BOX_COOKIES.filter(c => c.box === 'traditional')].sort((a, b) => b.rating - a.rating)[0];
  const bestDel = [...BOX_COOKIES.filter(c => c.box === 'deluxe')].sort((a, b) => b.rating - a.rating)[0];

  const tradText = bestTrad.rating > 0 ? `${bestTrad.name} (${bestTrad.rating}★)` : 'Még kóstolás alatt';
  const delText = bestDel.rating > 0 ? `${bestDel.name} (${bestDel.rating}★)` : 'Még kóstolás alatt';

  document.getElementById('cert-jury-winner').innerHTML = `
    Hagyományos kedvenc: <strong>${tradText}</strong><br/>
    Modern kedvenc: <strong>${delText}</strong>
  `;

  const ratedCookies = BOX_COOKIES.filter(c => c.rating > 0);
  document.getElementById('cert-jury-ratings').innerHTML = ratedCookies.length > 0
    ? ratedCookies.map(c => `<span>• ${c.name}: <strong>${'★'.repeat(c.rating)}</strong></span>`).join('')
    : `<span>Minden sütemény kóstolásra vár.</span>`;

  const comment = state.mode === 'senior'
    ? document.getElementById('senior-comment').value.trim()
    : document.getElementById('overall-comment').value.trim();

  document.getElementById('cert-jury-quote').textContent = comment
    ? `„${comment}”`
    : `„Köszönjük a karácsonyi süteményválogatást!”`;

  requestAnimationFrame(scaleCertificatePreview);
}

function scaleCertificatePreview() {
  const box = document.getElementById('cert-preview-scale-box');
  const paper = document.getElementById('certificate-node');
  if (!box || !paper || !box.offsetParent) return;
  const availWidth = box.clientWidth;
  const scale = Math.min(1, availWidth / 860);
  paper.style.transform = `scale(${scale})`;
  box.style.height = `${paper.offsetHeight * scale + 10}px`;
}

async function exportCertificate(type) {
  const paper = document.getElementById('certificate-node');
  const prevTransform = paper.style.transform;
  paper.style.transform = 'none'; // Render crisp unscaled

  try {
    const canvas = await html2canvas(paper, { scale: 2, useCORS: true, backgroundColor: '#faf4e8' });
    if (type === 'pdf') {
      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
      pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 8, 8, pdf.internal.pageSize.getWidth() - 16, pdf.internal.pageSize.getHeight() - 16);
      pdf.save(`${state.familyName}-Csalad-Karacsony-2026.pdf`);
    } else {
      const link = document.createElement('a');
      link.download = `${state.familyName}-Csalad-Karacsony-2026.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    }
  } finally {
    paper.style.transform = prevTransform;
    scaleCertificatePreview();
  }
}

// ==========================================================
// 9. NAVIGATION & EVENTS
// ==========================================================

function goToStep(stepKey) {
  stopKidsGame(false);
  document.querySelectorAll('.step-section').forEach(sec => sec.classList.remove('active'));
  document.getElementById(`step-${stepKey}`).classList.add('active');

  document.querySelectorAll('.stepper .step').forEach(st => {
    st.classList.toggle('active', st.dataset.step === String(stepKey));
  });

  if (String(stepKey) === '3') {
    populateCertificate();
    if (state.mode === 'gyerek' && typeof confetti === 'function') {
      confetti({ particleCount: 110, spread: 75, origin: { y: 0.6 } });
    }
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function bindEvents() {
  document.getElementById('demo-family-btn').addEventListener('click', () => {
    const val = document.getElementById('demo-family-input').value.trim();
    if (val) {
      setFamilyName(val);
      applyMode(state.mode);
    }
  });

  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', () => applyMode(btn.dataset.mode));
  });

  document.getElementById('toggle-info-btn').addEventListener('click', () => {
    document.getElementById('box-info-panel').classList.toggle('hidden');
  });

  document.querySelectorAll('.box-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.box-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      state.activeBox = tab.dataset.box;
      renderRatingCards();
    });
  });

  // Stepper buttons
  document.querySelectorAll('.stepper .step').forEach(st => {
    st.addEventListener('click', () => goToStep(st.dataset.step));
  });

  document.getElementById('to-next-after-1-btn').addEventListener('click', () => {
    goToStep(getGameConfig().enabled ? 'game' : '2');
  });
  document.getElementById('back-from-game-btn').addEventListener('click', () => goToStep('1'));
  document.getElementById('to-step-2-from-game-btn').addEventListener('click', () => goToStep('2'));
  document.getElementById('back-to-1-btn').addEventListener('click', () => goToStep(getGameConfig().enabled ? 'game' : '1'));
  document.getElementById('to-step-3-btn').addEventListener('click', () => goToStep('3'));
  document.getElementById('back-to-2-btn').addEventListener('click', () => goToStep('2'));

  // Game difficulty buttons & start
  document.querySelectorAll('.diff-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.diff-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.gameDifficulty = btn.dataset.diff;
    });
  });
  document.getElementById('start-game-btn').addEventListener('click', startKidsGame);

  // Secret ingredient & cookie name
  const secretSelect = document.getElementById('secret-select');
  const secretCustom = document.getElementById('secret-custom-input');
  secretSelect.addEventListener('change', () => {
    if (secretSelect.value === 'custom') {
      secretCustom.classList.remove('hidden');
      secretCustom.focus();
      state.secret = secretCustom.value || 'Titkos családi összetevő';
    } else {
      secretCustom.classList.add('hidden');
      state.secret = secretSelect.value;
    }
  });
  secretCustom.addEventListener('input', () => {
    state.secret = secretCustom.value.trim() || 'Titkos családi összetevő';
  });

  const nameInput = document.getElementById('cookie-custom-name');
  nameInput.addEventListener('input', () => {
    state.customCookieName = nameInput.value.trim() || `A ${state.familyName} Család Kreációja`;
    updateLiveCookiePreview();
  });

  document.getElementById('random-name-btn').addEventListener('click', () => {
    const list = state.mode === 'gyerek'
      ? ['Turbó Manó-Sütije', 'Csillagszóró Csodája', 'Mikulás-Kedvence']
      : ['Arany Karácsony Válogatása', 'Ünnepi Különlegessége', 'Téli Mesterreceptje'];
    const gen = `A ${state.familyName} Család ${list[Math.floor(Math.random() * list.length)]}`;
    nameInput.value = gen;
    state.customCookieName = gen;
    updateLiveCookiePreview();
  });

  // Downloads
  document.getElementById('download-pdf-btn').addEventListener('click', () => exportCertificate('pdf'));
  document.getElementById('download-png-btn').addEventListener('click', () => exportCertificate('png'));

  // Senior one-click save (uses hidden certificate rendered as PNG)
  document.getElementById('senior-save-btn').addEventListener('click', async () => {
    const btn = document.getElementById('senior-save-btn');
    btn.textContent = 'Mentés folyamatban...';
    const std = document.getElementById('standard-app');
    const s3 = document.getElementById('step-3');
    std.classList.remove('hidden');
    s3.classList.add('active');
    populateCertificate();
    await exportCertificate('png');
    s3.classList.remove('active');
    std.classList.add('hidden');
    btn.textContent = 'Emléklap elmentve! ❤️';
    setTimeout(() => { btn.textContent = 'Emléklap mentése a telefonra'; }, 2500);
  });
}

function initSnow() {
  const container = document.getElementById('snow-container');
  for (let i = 0; i < 20; i++) {
    const flake = document.createElement('div');
    flake.className = 'snowflake';
    flake.textContent = '•';
    flake.style.left = `${Math.random() * 100}vw`;
    flake.style.fontSize = `${Math.random() * 10 + 6}px`;
    flake.style.animationDuration = `${Math.random() * 10 + 8}s`;
    flake.style.animationDelay = `${Math.random() * 5}s`;
    container.appendChild(flake);
  }
}
