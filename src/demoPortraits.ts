export function getDemoPortraitSvg(avatarId: string): string {
  if (avatarId === "avatar-male") {
    // Marcus (Formal Portrait Style Avatar)
    return `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 350 400" width="100%" height="100%">
        <!-- Transparent background or soft studio vignette -->
        <rect width="350" height="400" fill="none" />
        
        <!-- Shoulder base -->
        <path d="M 75,340 C 75,300 110,270 175,270 C 240,270 275,300 275,340 C 275,370 275,400 275,400 L 75,400 Z" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="2"/>
        <!-- Inner simple collar line -->
        <path d="M 140,270 C 140,290 210,290 210,270" fill="none" stroke="#cbd5e1" stroke-width="4"/>
        
        <!-- Strong Neck -->
        <path d="M 150,210 L 150,285 C 150,290 200,290 200,285 L 200,210 Z" fill="#fbcfe8" />
        <!-- Neck Shadow -->
        <path d="M 150,210 Q 175,245 200,210 L 200,230 Q 175,260 150,230 Z" fill="#f472b6" opacity="0.3"/>
        
        <!-- Elegant Face oval shape -->
        <path d="M 125,120 C 125,75 145,70 175,70 C 205,70 225,75 225,120 C 225,170 215,225 175,225 C 135,225 125,170 125,120 Z" fill="#fed7aa" />
        
        <!-- Ears -->
        <circle cx="120" cy="140" r="10" fill="#fed7aa"/>
        <circle cx="230" cy="140" r="10" fill="#fed7aa"/>
        
        <!-- Minimalist Eye-glasses/Eyes/Eyebrows -->
        <path d="M 140,115 C 145,110 155,110 160,115" stroke="#451a03" stroke-width="2.5" fill="none"/>
        <path d="M 190,115 C 195,110 205,110 210,115" stroke="#451a03" stroke-width="2.5" fill="none"/>
        <circle cx="150" cy="125" r="3.5" fill="#451a03"/>
        <circle cx="200" cy="125" r="3.5" fill="#451a03"/>
        
        <!-- Designer stubble / Beard outline -->
        <path d="M 125,150 C 125,210 140,225 175,225 C 210,225 225,210 225,150 C 225,175 210,220 175,220 C 140,220 125,175 125,150 Z" fill="#9a3412" opacity="0.25"/>
        
        <!-- Smile / Nose -->
        <path d="M 170,140 L 175,150 L 170,155" stroke="#ea580c" stroke-width="2" fill="none"/>
        <path d="M 160,180 Q 175,195 190,180" stroke="#ea580c" stroke-width="2.5" fill="none"/>
        
        <!-- Modern Spiky/Comb hair styling (Dark brown) -->
        <path d="M 120,110 C 115,70 140,40 175,40 C 210,40 235,70 230,110 C 220,100 215,85 175,85 C 135,85 125,100 120,110 Z" fill="#451a03"/>
        <path d="M 145,45 L 160,30 L 165,45 M 165,42 L 180,25 L 185,42 M 185,42 L 195,28 L 205,45" fill="#451a03" stroke="#451a03" stroke-width="2"/>
        
        <!-- Label metadata -->
        <text x="175" y="375" font-family="sans-serif" font-weight="bold" font-size="14" fill="#475569" text-anchor="middle">Marcus (Formal Model)</text>
      </svg>
    `;
  } else {
    // Elena (Studio Portrait Style Avatar)
    return `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 350 400" width="100%" height="100%">
        <!-- transparent background -->
        <rect width="350" height="400" fill="none" />
        
        <!-- Delicate Shoulder drape -->
        <path d="M 85,345 C 85,305 115,275 175,275 C 235,275 265,305 265,345 C 265,370 265,400 265,400 L 85,400 Z" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="1.5"/>
        <!-- Scoop Neck T-shirt neck line -->
        <path d="M 135,275 C 135,310 215,310 215,275" fill="none" stroke="#94a3b8" stroke-width="2"/>
        
        <!-- Slender Neck -->
        <path d="M 152,205 L 152,280 C 158,295 192,295 198,280 L 198,205 Z" fill="#ffedd5" />
        <!-- Soft blush Shadow on neck -->
        <path d="M 152,205 Q 175,235 198,205 L 198,220 Q 175,250 152,220 Z" fill="#fda4af" opacity="0.4"/>
        
        <!-- Oval delicate face -->
        <path d="M 130,125 C 130,80 148,72 175,72 C 202,72 220,80 220,125 C 220,175 210,215 175,215 C 140,215 130,175 130,125 Z" fill="#ffedd5" />
        
        <!-- Ears with golden earrings -->
        <circle cx="125" cy="145" r="8" fill="#ffedd5"/>
        <circle cx="123" cy="151" r="3.5" fill="#fbbf24"/>
        
        <circle cx="225" cy="145" r="8" fill="#ffedd5"/>
        <circle cx="227" cy="151" r="3.5" fill="#fbbf24"/>
        
        <!-- Expressive eyes, makeup lashes, rosy cheeks -->
        <path d="M 142,122 C 148,118 156,118 160,122" stroke="#1f2937" stroke-width="2" fill="none"/>
        <path d="M 190,122 C 194,118 202,118 208,122" stroke="#1f2937" stroke-width="2" fill="none"/>
        <circle cx="151" cy="129" r="3" fill="#1e293b"/>
        <circle cx="199" cy="129" r="3" fill="#1e293b"/>
        <!-- Soft blush -->
        <circle cx="140" cy="152" r="8" fill="#fda4af" opacity="0.4"/>
        <circle cx="210" cy="152" r="8" fill="#fda4af" opacity="0.4"/>
        
        <!-- Nose / Red lips smile -->
        <path d="M 172,142 Q 175,148 172,154" stroke="#f43f5e" stroke-width="1.5" fill="none"/>
        <path d="M 162,175 Q 175,190 188,175 Q 175,180 162,175 Z" fill="#e11d48"/>
        
        <!-- Elegant wavy hair tied or draped over shoulders -->
        <path d="M 175,45 C 120,45 118,100 118,140 C 118,170 124,195 125,220 C 127,190 134,110 175,110 C 216,110 223,190 225,220 C 226,195 232,170 232,140 C 232,100 230,45 175,45 Z" fill="#1c1917"/>
        <!-- Cute top bun block -->
        <circle cx="175" cy="40" r="18" fill="#1c1917"/>
        
        <!-- Label metadata -->
        <text x="175" y="375" font-family="sans-serif" font-weight="bold" font-size="14" fill="#475569" text-anchor="middle">Elena (Studio Model)</text>
      </svg>
    `;
  }
}

export function getDemoPortraitDataUrl(avatarId: string): string {
  const svg = getDemoPortraitSvg(avatarId);
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
