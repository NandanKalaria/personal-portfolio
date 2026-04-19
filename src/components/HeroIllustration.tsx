/* SVG illustration of Nandan at the Golden Gate Bridge (Marin Headlands viewpoint) */

type Props = { className?: string }

export function HeroIllustration({ className }: Props) {
  return (
    <svg
      viewBox="0 0 340 460"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        {/* Sky: lavender-blue → mauve-pink → warm orange */}
        <linearGradient id="hi-sky" x1="0" y1="0" x2="0" y2="460" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="#9AAABF" />
          <stop offset="36%"  stopColor="#C0A8C0" />
          <stop offset="66%"  stopColor="#D8987A" />
          <stop offset="100%" stopColor="#E8B280" />
        </linearGradient>
        {/* Horizon glow radial */}
        <radialGradient id="hi-glow" cx="170" cy="232" r="165" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="#F0A060" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#F0A060" stopOpacity="0" />
        </radialGradient>
        {/* Water */}
        <linearGradient id="hi-water" x1="0" y1="226" x2="0" y2="312" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="#6A8E9E" />
          <stop offset="100%" stopColor="#587888" />
        </linearGradient>
        {/* Ground */}
        <linearGradient id="hi-ground" x1="0" y1="306" x2="0" y2="460" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="#8C7355" />
          <stop offset="100%" stopColor="#6C5640" />
        </linearGradient>
        {/* Jacket */}
        <linearGradient id="hi-jacket" x1="0" y1="238" x2="0" y2="344" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="#CCAF88" />
          <stop offset="100%" stopColor="#BEA07A" />
        </linearGradient>
        {/* Face (subtle radial warm light from left) */}
        <radialGradient id="hi-face" cx="150" cy="192" r="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="#A07048" />
          <stop offset="100%" stopColor="#7A5030" />
        </radialGradient>
        {/* Rounded clip */}
        <clipPath id="hi-clip">
          <rect width="340" height="460" rx="20" />
        </clipPath>
      </defs>

      <g clipPath="url(#hi-clip)">

        {/* ─── SKY ─── */}
        <rect width="340" height="460" fill="url(#hi-sky)" />
        <rect width="340" height="460" fill="url(#hi-glow)" />

        {/* Moon crescent – top right (visible in photo) */}
        <circle cx="290" cy="30" r="9"   fill="#D8D0BF" opacity="0.72" />
        <circle cx="294" cy="28" r="7.5" fill="#C0A8C0" opacity="0.90" />

        {/* ─── DISTANT HILLS (right side) ─── */}
        <path d="M155,215 Q198,190 250,192 Q292,188 340,200 L340,242 L155,242 Z"
              fill="#8898B4" opacity="0.42" />
        <path d="M200,208 Q242,192 295,194 L340,194 L340,215 L200,215 Z"
              fill="#7888A4" opacity="0.30" />

        {/* ─── DISTANT CITY (left background, very faint) ─── */}
        <g fill="#7888A4" opacity="0.22">
          <rect x="5"  y="194" width="5" height="14" />
          <rect x="12" y="188" width="6" height="20" />
          <rect x="20" y="192" width="4" height="16" />
          <rect x="27" y="185" width="7" height="23" />
          <rect x="36" y="190" width="5" height="18" />
          <rect x="43" y="195" width="4" height="13" />
          <rect x="49" y="187" width="6" height="21" />
          <rect x="57" y="193" width="4" height="15" />
        </g>

        {/* ─── BAY WATER ─── */}
        <path d="M0,232 Q85,224 170,230 Q258,236 340,226 L340,312 L0,312 Z"
              fill="url(#hi-water)" />
        {/* Shimmer lines */}
        <path d="M12,242 Q52,237 92,242"     stroke="#7AABBB" strokeWidth="0.7" opacity="0.50" />
        <path d="M188,248 Q236,242 284,248"  stroke="#7AABBB" strokeWidth="0.7" opacity="0.40" />
        <path d="M38,260 Q98,254 158,260"    stroke="#7AABBB" strokeWidth="0.5" opacity="0.32" />

        {/* ─── GOLDEN GATE BRIDGE ─── */}
        <g fill="#C0472A">
          {/* Tower left leg */}
          <rect x="50" y="50"  width="13" height="234" />
          {/* Tower right leg */}
          <rect x="76" y="50"  width="13" height="234" />
          {/* Horizontal cross-braces */}
          <rect x="50" y="70"  width="39" height="7" />
          <rect x="50" y="108" width="39" height="7" />
          <rect x="50" y="150" width="39" height="6" />
          <rect x="50" y="192" width="39" height="5" />
          <rect x="50" y="228" width="39" height="4" />
          {/* Art Deco cap tiers */}
          <rect x="44" y="42"  width="51" height="10" />
          <rect x="47" y="33"  width="45" height="10" />
          <rect x="50" y="25"  width="39" height="9"  />
          <rect x="53" y="18"  width="33" height="8"  />
          <rect x="56" y="12"  width="27" height="7"  />
        </g>
        {/* Inner tower shadow */}
        <rect x="62" y="50" width="2" height="234" fill="#901A0A" opacity="0.28" />

        {/* Main suspension cables */}
        <path d="M50,14 Q22,72 0,112"          stroke="#C0472A" strokeWidth="4" strokeLinecap="round" />
        <path d="M89,14 Q176,112 270,194"       stroke="#C0472A" strokeWidth="4" strokeLinecap="round" />
        {/* Cable depth shadow */}
        <path d="M50,17 Q21,75 0,116"           stroke="#901A0A" strokeWidth="1.8" strokeLinecap="round" opacity="0.38" />
        <path d="M89,17 Q176,115 270,198"       stroke="#901A0A" strokeWidth="1.8" strokeLinecap="round" opacity="0.38" />

        {/* Suspender hangers – back span */}
        {([[12,76],[22,88],[34,99],[44,109]] as [number,number][]).map(([x,y],i) => (
          <line key={`hL${i}`} x1={x} y1={y} x2={x} y2={234} stroke="#C0472A" strokeWidth="1.3" opacity="0.58" />
        ))}
        {/* Suspender hangers – main span */}
        {([[110,119],[132,135],[154,149],[176,162],[198,174],[220,185],[244,194],[266,201]] as [number,number][]).map(([x,y],i) => (
          <line key={`hR${i}`} x1={x} y1={y} x2={x} y2={234} stroke="#C0472A" strokeWidth="1.3" opacity={0.60 - i * 0.054} />
        ))}

        {/* Road deck */}
        <rect x="0" y="232" width="340" height="6"   fill="#C0472A" opacity="0.75" />
        <rect x="0" y="238" width="340" height="2.5" fill="#901A0A" opacity="0.35" />

        {/* ─── FOREGROUND GROUND ─── */}
        <path d="M0,308 Q65,295 140,300 Q218,307 288,296 Q316,292 340,295 L340,460 L0,460 Z"
              fill="url(#hi-ground)" />
        <path d="M0,328 Q55,318 125,324 Q202,330 272,320 Q310,316 340,320 L340,460 L0,460 Z"
              fill="#6C5640" opacity="0.55" />

        {/* Dry scrub / grass – right side */}
        <g stroke="#5C6C48" strokeWidth="1.8" strokeLinecap="round">
          <path d="M266,304 Q268,292 271,304" />
          <path d="M277,300 Q280,287 283,300" />
          <path d="M290,306 Q293,293 296,306" />
          <path d="M302,302 Q305,290 308,302" />
          <path d="M272,318 Q274,309 277,318" />
          <path d="M285,314 Q288,305 291,314" />
        </g>

        {/* ─── LOCK FENCE (left foreground) ─── */}
        <line x1="0"  y1="268" x2="0"  y2="332" stroke="#9A9A9A" strokeWidth="1.5" />
        <line x1="20" y1="266" x2="20" y2="330" stroke="#9A9A9A" strokeWidth="1.5" />
        <g stroke="#ABABAB" strokeWidth="0.9" fill="none">
          <path d="M0,276 Q10,272 20,276" />
          <path d="M0,285 Q10,281 20,285" />
          <path d="M0,294 Q10,290 20,294" />
          <path d="M0,303 Q10,299 20,303" />
          <path d="M0,312 Q10,308 20,312" />
        </g>
        {/* Colorful locks with shackles */}
        <rect x="1"  y="271" width="7" height="7" rx="1.5" fill="#E8640A" />
        <path d="M2.5,271 Q4.5,268 7.5,271" stroke="#C0500A" strokeWidth="0.8" fill="none" />
        <rect x="12" y="279" width="7" height="7" rx="1.5" fill="#4A8AD9" />
        <path d="M13.5,279 Q16,276 18.5,279" stroke="#3878C0" strokeWidth="0.8" fill="none" />
        <rect x="1"  y="289" width="7" height="7" rx="1.5" fill="#5AAF48" />
        <path d="M2.5,289 Q4.5,286 7.5,289" stroke="#489038" strokeWidth="0.8" fill="none" />
        <rect x="12" y="297" width="7" height="7" rx="1.5" fill="#D04040" />
        <path d="M13.5,297 Q16,294 18.5,297" stroke="#B03030" strokeWidth="0.8" fill="none" />
        <rect x="1"  y="307" width="7" height="7" rx="1.5" fill="#E8C042" />
        <path d="M2.5,307 Q4.5,304 7.5,307" stroke="#C8A030" strokeWidth="0.8" fill="none" />
        <rect x="12" y="267" width="7" height="7" rx="1.5" fill="#9B52D4" />
        <path d="M13.5,267 Q16,264 18.5,267" stroke="#8840C0" strokeWidth="0.8" fill="none" />

        {/* ─── WOODEN POST (right) ─── */}
        <rect x="314" y="290" width="18" height="96" rx="3.5" fill="#8B6845" />
        <rect x="311" y="285" width="24" height="11" rx="2.5" fill="#7A5835" />
        <rect x="317" y="330" width="11" height="8" rx="1.5" fill="#E8E4D8" opacity="0.50" />

        {/* ═══════════════ PERSON ═══════════════ */}

        {/* Legs / dark trousers (partially visible at bottom) */}
        <path d="M143,460 L148,340 Q153,337 162,337 L162,460 Z" fill="#181828" />
        <path d="M181,460 L176,340 Q171,337 162,337 L162,460 Z" fill="#1A1A2E" />

        {/* ── JACKET BODY ── */}
        <path d="M122,340 Q118,288 126,258 Q133,242 148,238 L176,238
                 Q191,242 198,258 Q206,288 202,340 Q184,350 162,352 Q140,350 122,340 Z"
              fill="url(#hi-jacket)" />
        {/* Jacket side shadows */}
        <path d="M122,340 Q118,288 126,258 Q132,249 139,244 Q131,268 133,314 Q129,325 122,340 Z"
              fill="#A88860" opacity="0.38" />
        <path d="M202,340 Q206,288 198,258 Q192,249 185,244 Q193,268 191,314 Q195,325 202,340 Z"
              fill="#A88860" opacity="0.38" />

        {/* White shirt collar visible at V-neck */}
        <path d="M150,240 Q162,255 174,240 Q172,256 162,263 Q152,256 150,240 Z" fill="#EDEAD8" />
        <line x1="162" y1="255" x2="162" y2="264" stroke="#D4D0BE" strokeWidth="0.9" opacity="0.5" />

        {/* Jacket lapels */}
        <path d="M148,238 Q141,246 140,257 Q145,262 153,255 Q153,249 155,242 Z"
              fill="#BCA07E" />
        <path d="M176,238 Q183,246 184,257 Q179,262 171,255 Q171,249 169,242 Z"
              fill="#BCA07E" />
        <path d="M148,238 Q141,246 140,257 Q146,265 154,255" stroke="#A08868" strokeWidth="1" fill="none" />
        <path d="M176,238 Q183,246 184,257 Q178,265 170,255" stroke="#A08868" strokeWidth="1" fill="none" />

        {/* Shirt collar shape */}
        <path d="M152,240 Q148,233 153,229 L171,229 Q176,233 172,240 Q166,247 162,249 Q158,247 152,240 Z"
              fill="#E2DDD0" />

        {/* Button placket */}
        <line x1="162" y1="264" x2="162" y2="342" stroke="#A09060" strokeWidth="1" opacity="0.45" />
        <circle cx="162" cy="276" r="2.2" fill="#CAB890" stroke="#A09070" strokeWidth="0.6" />
        <circle cx="162" cy="291" r="2.2" fill="#CAB890" stroke="#A09070" strokeWidth="0.6" />
        <circle cx="162" cy="308" r="2.2" fill="#CAB890" stroke="#A09070" strokeWidth="0.6" />

        {/* Chest pockets */}
        <path d="M134,272 L134,284 L150,284 L150,272 Q143,269 134,272 Z"
              stroke="#A08868" strokeWidth="1" fill="#C4A27E" fillOpacity="0.28" />
        <path d="M174,272 L174,284 L190,284 L190,272 Q183,269 174,272 Z"
              stroke="#A08868" strokeWidth="1" fill="#C4A27E" fillOpacity="0.28" />

        {/* ── LEFT ARM ── */}
        {/* Jacket sleeve */}
        <path d="M122,340 Q106,314 108,284 Q112,262 120,264 Q127,267 130,280 L138,320 Q131,330 122,340 Z"
              fill="#CCAF88" />
        {/* Rolled cuff */}
        <rect x="106" y="276" width="16" height="9" rx="1.5" fill="#B89870" opacity="0.80" />
        <path d="M106,276 Q114,271 122,276" stroke="#A08860" strokeWidth="0.7" fill="none" />
        {/* Forearm skin */}
        <path d="M120,264 Q112,280 114,300 Q116,314 124,320 Q134,324 138,316 Q137,302 133,284 Z"
              fill="#8A5E3A" />
        <path d="M114,300 Q116,314 124,320 Q122,312 118,300 Z" fill="#7A4E2A" opacity="0.28" />

        {/* ── RIGHT ARM ── */}
        {/* Jacket sleeve */}
        <path d="M202,340 Q218,314 216,284 Q212,262 204,264 Q197,267 194,280 L186,320 Q193,330 202,340 Z"
              fill="#CCAF88" />
        {/* Rolled cuff */}
        <rect x="202" y="276" width="16" height="9" rx="1.5" fill="#B89870" opacity="0.80" />
        <path d="M202,276 Q210,271 218,276" stroke="#A08860" strokeWidth="0.7" fill="none" />
        {/* Forearm skin */}
        <path d="M204,264 Q212,280 210,300 Q208,314 200,320 Q190,324 186,316 Q187,302 191,284 Z"
              fill="#8A5E3A" />
        <path d="M210,300 Q208,314 200,320 Q202,312 206,300 Z" fill="#7A4E2A" opacity="0.28" />

        {/* Hands loosely clasped in front */}
        <path d="M132,318 Q140,325 155,330 Q162,333 169,330 Q184,325 192,318
                 Q181,334 162,337 Q143,334 132,318 Z"
              fill="#8A5E3A" />
        <path d="M148,330 Q162,336 176,330" stroke="#7A4E2A" strokeWidth="0.8" opacity="0.38" />

        {/* ── NECK ── */}
        <path d="M154,232 L154,248 Q157,252 162,254 Q167,252 170,248 L170,232 Z" fill="#8A5E3A" />
        <path d="M154,240 L154,250 Q154,244 154,240 Z" fill="#7A4E2A" opacity="0.30" />

        {/* ── HEAD ── */}
        <ellipse cx="162" cy="196" rx="33" ry="37" fill="url(#hi-face)" />

        {/* Ears */}
        <ellipse cx="129" cy="202" rx="5.5" ry="7.5" fill="#8A5E3A" />
        <path d="M131,196 Q132,203 131,209" stroke="#7A4E2A" strokeWidth="1.2" fill="none" opacity="0.45" />
        <ellipse cx="195" cy="202" rx="5.5" ry="7.5" fill="#8A5E3A" />
        <path d="M193,196 Q192,203 193,209" stroke="#7A4E2A" strokeWidth="1.2" fill="none" opacity="0.45" />

        {/* ── HAIR ── */}
        <path d="M130,196 Q129,172 138,161 Q148,152 162,150 Q176,152 186,161 Q195,172 194,196
                 Q190,178 184,170 Q174,162 162,160 Q150,162 140,170 Q134,178 130,196 Z"
              fill="#130E05" />
        <path d="M136,160 Q148,148 162,146 Q176,148 188,160 Q174,154 162,152 Q150,154 136,160 Z"
              fill="#0C0805" />
        {/* Side hair over ears */}
        <path d="M130,196 Q127,208 129,216 Q128,206 134,194 Z" fill="#130E05" />
        <path d="M194,196 Q197,208 195,216 Q196,206 190,194 Z" fill="#130E05" />

        {/* ── FACE DETAILS ── */}
        {/* Cheek warmth */}
        <ellipse cx="144" cy="212" rx="9"  ry="7"  fill="#C07850" opacity="0.11" />
        <ellipse cx="180" cy="212" rx="9"  ry="7"  fill="#C07850" opacity="0.11" />
        {/* Subtle forehead shadow */}
        <ellipse cx="162" cy="175" rx="22" ry="11" fill="#7A4E28" opacity="0.12" />

        {/* Eyebrows */}
        <path d="M140,191 Q148,186 157,189" stroke="#1A1208" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        <path d="M167,189 Q176,186 184,191" stroke="#1A1208" strokeWidth="2.8" strokeLinecap="round" fill="none" />

        {/* Left eye */}
        <ellipse cx="149" cy="200" rx="7"   ry="5.5" fill="#F0EBE0" />
        <ellipse cx="149" cy="200" rx="5.5" ry="4.5" fill="#221408" />
        <circle  cx="149" cy="200" r="3.2"           fill="#2E1C0C" />
        <circle  cx="150.8" cy="198.5" r="1.2"       fill="white"   opacity="0.72" />
        <path d="M142.5,197 Q149,193.5 155.5,197" stroke="#7A5235" strokeWidth="0.8" fill="none" opacity="0.55" />
        <path d="M143,203 Q149,205.5 155.5,203"   stroke="#7A5235" strokeWidth="0.6" fill="none" opacity="0.38" />

        {/* Right eye */}
        <ellipse cx="175" cy="200" rx="7"   ry="5.5" fill="#F0EBE0" />
        <ellipse cx="175" cy="200" rx="5.5" ry="4.5" fill="#221408" />
        <circle  cx="175" cy="200" r="3.2"           fill="#2E1C0C" />
        <circle  cx="176.8" cy="198.5" r="1.2"       fill="white"   opacity="0.72" />
        <path d="M168.5,197 Q175,193.5 181.5,197" stroke="#7A5235" strokeWidth="0.8" fill="none" opacity="0.55" />
        <path d="M168.5,203 Q175,205.5 181.5,203"  stroke="#7A5235" strokeWidth="0.6" fill="none" opacity="0.38" />

        {/* Nose */}
        <path d="M158,206 Q155,216 154,220 Q158,225 162,224 Q166,225 170,220 Q169,216 166,206"
              stroke="#7A4E28" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        <ellipse cx="155" cy="220" rx="3.5" ry="2"  fill="#7A4E28" opacity="0.28" />
        <ellipse cx="169" cy="220" rx="3.5" ry="2"  fill="#7A4E28" opacity="0.28" />
        <path d="M159,206 Q161,203 162,201" stroke="#7A4E28" strokeWidth="0.8" fill="none" opacity="0.40" />

        {/* Smile (wide, happy – matching the photo) */}
        <path d="M149,229 Q162,242 175,229" stroke="#7A4020" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M152,229 Q162,239 172,229 Q162,237 152,229 Z" fill="#F0ECE0" opacity="0.80" />
        {/* Smile dimples */}
        <path d="M148,227 Q145,231 147,236" stroke="#7A5235" strokeWidth="0.9" fill="none" opacity="0.40" />
        <path d="M176,227 Q179,231 177,236" stroke="#7A5235" strokeWidth="0.9" fill="none" opacity="0.40" />

        {/* Beard */}
        <path d="M130,213 Q129,229 133,238 Q140,250 150,254 Q156,257 162,258
                 Q168,257 174,254 Q184,250 191,238 Q195,229 194,213
                 Q190,226 186,233 Q178,244 162,246 Q146,244 138,233 Q134,226 130,213 Z"
              fill="#120C04" opacity="0.90" />
        {/* Mustache */}
        <path d="M151,227 Q156,222 162,224 Q168,222 173,227 Q169,219 162,221 Q155,219 151,227 Z"
              fill="#120C04" opacity="0.80" />

        {/* Warm light sheen on left side of face (sunset direction) */}
        <ellipse cx="141" cy="200" rx="14" ry="19" fill="#E09050" opacity="0.07" />

      </g>
    </svg>
  )
}
