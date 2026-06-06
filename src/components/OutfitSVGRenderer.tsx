import React from "react";

interface SvgProps {
  id: string;
  className?: string;
  width?: string | number;
  height?: string | number;
  primaryColor?: string;
}

export function getOutfitSvgString(id: string, primaryColor: string): string {
  // We'll return full, beautiful, detailed professional illustrations as vector SVG strings
  const color = primaryColor || "#1e3a8a";

  switch (id) {
    case "outfit-executive-navy":
      return `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 450" width="100%" height="100%">
          <!-- White shirt collar -->
          <polygon points="175,100 225,100 200,165" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
          <line x1="200" y1="125" x2="200" y2="165" stroke="#cbd5e1" stroke-width="2"/>
          
          <!-- Crimson Silk Tie -->
          <polygon points="194,120 206,120 212,180 200,240 188,180" fill="#dc2626"/>
          <!-- Tie knot -->
          <polygon points="191,120 209,120 204,136 196,136" fill="#b91c1c" stroke="#991b1b" stroke-width="1"/>
          
          <!-- Jacket Outer Body -->
          <path d="M 120,180 C 100,250 80,380 80,450 L 320,450 C 320,380 300,250 280,180 C 260,110 240,90 200,90 C 160,90 140,110 120,180 Z" fill="${color}"/>
          
          <!-- Peak Lapels Left -->
          <path d="M 200,160 L 140,240 L 115,225 L 145,150 L 175,98 L 200,160 Z" fill="#172554" stroke="#1e3a8a" stroke-width="1.5"/>
          <!-- Peak Lapels Right -->
          <path d="M 200,160 L 260,240 L 285,225 L 255,150 L 225,98 L 200,160 Z" fill="#172554" stroke="#1e3a8a" stroke-width="1.5"/>
          
          <!-- Inner vest opening slit -->
          <polygon points="190,160 210,160 200,250" fill="#0f172a"/>
          
          <!-- Handkerchief pocket fold -->
          <rect x="135" y="195" width="28" height="6" transform="rotate(-12 135 195)" fill="#ffffff" rx="1"/>
          <polygon points="138,193 148,180 155,191" fill="#dc2626" transform="rotate(-12 135 195)"/>
          
          <!-- Premium Gold buttons detail -->
          <circle cx="195" cy="300" r="4.5" fill="#f59e0b" stroke="#d97706" stroke-width="1"/>
          <circle cx="205" cy="300" r="4.5" fill="#f59e0b" stroke="#d97706" stroke-width="1"/>
          <circle cx="195" cy="335" r="4.5" fill="#f59e0b" stroke="#d97706" stroke-width="1"/>
          <circle cx="205" cy="335" r="4.5" fill="#f59e0b" stroke="#d97706" stroke-width="1"/>
          
          <!-- Stitching / Shadow details -->
          <path d="M 120,180 C 120,280 130,360 140,450" stroke="#0f172a" stroke-width="1.5" fill="none" opacity="0.3"/>
          <path d="M 280,180 C 280,280 270,360 260,450" stroke="#0f172a" stroke-width="1.5" fill="none" opacity="0.3"/>
        </svg>
      `;

    case "outfit-charcoal-double":
      return `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 450" width="100%" height="100%">
          <!-- Ice Blue Shirt collar -->
          <polygon points="175,100 225,100 200,160" fill="#f0fdf4" stroke="#bbf7d0" stroke-width="1.5"/>
          <!-- Teal Tie -->
          <polygon points="196,118 204,118 208,180 200,250 192,180" fill="#0d9488"/>
          
          <!-- Charcoal Jacket Outer Body -->
          <path d="M 125,178 C 105,248 85,378 85,448 L 315,448 C 315,378 295,248 275,178 C 255,108 235,88 200,88 C 165,88 145,108 125,178 Z" fill="${color}"/>
          
          <!-- Broad Peaked Double-Breasted Lapels Left -->
          <path d="M 200,155 L 130,225 L 110,210 L 140,140 L 175,95 L 200,155 Z" fill="#1f2937" stroke="#374151" stroke-width="2"/>
          <!-- lapel seam shadow -->
          <line x1="140" y1="140" x2="160" y2="185" stroke="#111827" stroke-width="1.5" opacity="0.4" />
          
          <!-- Broad Peaked Lapels Right -->
          <path d="M 200,155 L 270,225 L 290,210 L 260,140 L 225,95 L 200,155 Z" fill="#1f2937" stroke="#374151" stroke-width="2"/>
          
          <!-- Right Lapel overlap button line -->
          <path d="M 200,155 L 208,280 Q 210,340 216,448" stroke="#111827" stroke-width="2.5" fill="none" opacity="0.5"/>
          
          <!-- Six Double-Breasted Gold Buttons -->
          <circle cx="170" cy="240" r="5" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>
          <circle cx="230" cy="240" r="5" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>
          
          <circle cx="168" cy="285" r="5" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>
          <circle cx="232" cy="285" r="5" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>
          
          <circle cx="166" cy="330" r="5" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>
          <circle cx="234" cy="330" r="5" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>
        </svg>
      `;

    case "outfit-royal-tuxedo":
      return `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 450" width="100%" height="100%">
          <!-- Crisp pleated white shirt -->
          <polygon points="172,98 228,98 200,162" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
          <!-- Pleat panel details -->
          <line x1="192" y1="98" x2="192" y2="160" stroke="#f1f5f9" stroke-width="1.5"/>
          <line x1="208" y1="98" x2="208" y2="160" stroke="#f1f5f9" stroke-width="1.5"/>
          <circle cx="200" cy="120" r="1.5" fill="#000"/>
          <circle cx="200" cy="140" r="1.5" fill="#000"/>
          
          <!-- Black bowtie -->
          <polygon points="184,110 196,115 184,120 M 216,110 204,115 216,120" fill="#000000" stroke="#1e293b" stroke-width="1"/>
          <polygon points="184,110 200,116 184,122" fill="#000"/>
          <polygon points="216,110 200,116 216,122" fill="#000"/>
          <circle cx="200" cy="116" r="3.5" fill="#111" stroke="#000" stroke-width="1"/>
          
          <!-- Midnight Blue Tuxedo Outer Jacket -->
          <path d="M 120,180 C 100,250 80,385 80,450 L 320,450 C 320,385 300,250 280,180 C 262,112 240,92 200,92 C 160,92 138,112 120,180 Z" fill="${color}"/>
          
          <!-- Sateen Curved Tuxedo Lapels Left -->
          <path d="M 200,165 C 170,165 140,140 128,190 C 122,215 130,260 178,320 L 200,165 Z" fill="#030712" stroke="#111827" stroke-width="1"/>
          <!-- Sateen Curved Lapels Right -->
          <path d="M 200,165 C 230,165 260,140 272,190 C 278,215 270,260 222,320 L 200,165 Z" fill="#030712" stroke="#111827" stroke-width="1"/>
          
          <!-- Single satin button -->
          <circle cx="200" cy="335" r="5" fill="#030712" stroke="#111827" stroke-width="2"/>
        </svg>
      `;

    case "outfit-camel-trench":
      return `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 450" width="100%" height="100%">
          <!-- Charcoal base high turtle neck collar visible under trenchcoat -->
          <path d="M 175,100 C 175,80 225,80 225,100 L 220,135 L 180,135 Z" fill="#111827"/>
          
          <!-- Outer Trench Coat Body -->
          <path d="M 115,160 C 95,230 75,370 75,450 L 325,450 C 325,370 305,230 285,160 Z" fill="${color}"/>
          
          <!-- Epaulets on shoulders -->
          <polygon points="115,160 145,150 155,162 125,172" fill="#b45309" stroke="#78350f" stroke-width="1"/>
          <polygon points="285,160 255,150 245,162 275,172" fill="#b45309" stroke="#78350f" stroke-width="1"/>
          
          <!-- Dramatic trench collars left -->
          <path d="M 190,130 L 125,230 L 105,220 L 140,140 Z" fill="#b45309" stroke="#78350f" stroke-width="1.5"/>
          <!-- Dramatic collars right -->
          <path d="M 210,130 L 275,230 L 295,220 L 260,140 Z" fill="#b45309" stroke="#78350f" stroke-width="1.5"/>
          
          <!-- Storm flap overlay flap chest left -->
          <path d="M 130,190 L 190,210 L 185,260 L 120,240 Z" fill="#92400e" opacity="0.9" stroke="#78350f" stroke-width="1"/>
          
          <!-- Storm belt and mock buttons -->
          <rect x="130" y="380" width="140" height="15" fill="#78350f" rx="2" stroke="#451a03" stroke-width="1"/>
          <circle cx="165" cy="270" r="6" fill="#1e293b"/>
          <circle cx="235" cy="270" r="6" fill="#1e293b"/>
          <circle cx="165" cy="330" r="6" fill="#1e293b"/>
          <circle cx="235" cy="330" r="6" fill="#1e293b"/>
        </svg>
      `;

    case "outfit-heritage-denim":
      return `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 450" width="100%" height="100%">
          <!-- Inner simple white top collar -->
          <path d="M 175,110 Q 200,145 225,110 L 210,135 L 190,135 Z" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>
          
          <!-- Denim jacket outer frame -->
          <path d="M 122,175 C 98,245 80,375 80,450 L 320,450 C 320,375 302,245 278,175 Z" fill="${color}"/>
          
          <!-- Traditional pointed shirt-like denim collar -->
          <polygon points="175,110 145,170 190,165" fill="#1d4ed8" stroke="#fbbf24" stroke-width="1.5"/>
          <polygon points="225,110 255,170 210,165" fill="#1d4ed8" stroke="#fbbf24" stroke-width="1.5"/>
          
          <!-- Front chest premium copper pockets left -->
          <path d="M 125,210 L 160,205 L 160,250 L 142,265 L 125,250 Z" fill="#1e40af" stroke="#fbbf24" stroke-width="1.5"/>
          <circle cx="142.5" cy="216" r="3" fill="#d97706"/>
          
          <!-- Chest pockets right -->
          <path d="M 275,210 L 240,205 L 240,250 L 258,265 L 275,250 Z" fill="#1e40af" stroke="#fbbf24" stroke-width="1.5"/>
          <circle cx="257.5" cy="216" r="3" fill="#d97706"/>
          
          <!-- Center zipper line / seam contrast gold stitching -->
          <line x1="200" y1="165" x2="200" y2="450" stroke="#fbbf24" stroke-width="2" stroke-dasharray="3,3"/>
          <line x1="195" y1="165" x2="195" y2="450" stroke="#fbbf24" stroke-width="1" opacity="0.6"/>
          <line x1="205" y1="165" x2="205" y2="450" stroke="#fbbf24" stroke-width="1" opacity="0.6"/>
          
          <!-- Vintage metal snap buttons -->
          <circle cx="200" cy="195" r="4.5" fill="#94a3b8" stroke="#475569" stroke-width="1.5"/>
          <circle cx="200" cy="245" r="4.5" fill="#94a3b8" stroke="#475569" stroke-width="1.5"/>
          <circle cx="200" cy="295" r="4.5" fill="#94a3b8" stroke="#475569" stroke-width="1.5"/>
          <circle cx="200" cy="345" r="4.5" fill="#94a3b8" stroke="#475569" stroke-width="1.5"/>
          <circle cx="200" cy="395" r="4.5" fill="#94a3b8" stroke="#475569" stroke-width="1.5"/>
        </svg>
      `;

    case "outfit-vintage-leather":
      return `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 450" width="100%" height="100%">
          <!-- Charcoal heavy knit crewneck under jacket -->
          <path d="M 170,110 Q 200,150 230,110 L 215,135 L 185,135 Z" fill="#1e293b"/>
          
          <!-- Biker Leather Jacket Body -->
          <path d="M 120,172 C 100,242 80,372 80,450 L 320,450 C 320,372 300,242 280,172 Z" fill="${color}"/>
          
          <!-- Thick lapels with metal studs Left -->
          <path d="M 175,115 L 125,210 L 150,212 L 180,145 Z" fill="#451a03" stroke="#1c1917" stroke-width="1"/>
          <circle cx="136" cy="198" r="3" fill="#cbd5e1" stroke="#475569" stroke-width="0.5"/>
          
          <!-- Thick lapels with metal studs Right -->
          <path d="M 225,115 L 275,210 L 250,212 L 220,145 Z" fill="#451a03" stroke="#1c1917" stroke-width="1"/>
          <circle cx="264" cy="198" r="3" fill="#cbd5e1" stroke="#475569" stroke-width="0.5"/>
          
          <!-- Asymmetric silver zippers line -->
          <path d="M 183,142 L 220,350 M 222,350 L 225,450" stroke="#cbd5e1" stroke-width="3.5" stroke-dasharray="1,1" fill="none"/>
          
          <!-- Pocket zippers horizontal and slanted -->
          <line x1="130" y1="280" x2="165" y2="285" stroke="#cbd5e1" stroke-width="2.5" />
          <line x1="260" y1="260" x2="285" y2="295" stroke="#cbd5e1" stroke-width="2.5" />
          
          <!-- Metallic buckles decoration on waist sides -->
          <rect x="90" y="410" width="22" height="10" fill="#451a03" rx="1" stroke="#111" stroke-width="1"/>
          <circle cx="101" cy="415" r="2.5" fill="#fff"/>
          <rect x="288" y="410" width="22" height="10" fill="#451a03" rx="1" stroke="#111" stroke-width="1"/>
          <circle cx="299" cy="415" r="2.5" fill="#fff"/>
        </svg>
      `;

    case "outfit-suede-bomber":
      return `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 450" width="100%" height="100%">
          <!-- Ribbed active collar -->
          <path d="M 172,112 C 185,100 215,100 228,112 L 220,135 L 180,135 Z" fill="#042f2e" stroke="#134e4a" stroke-width="1"/>
          <line x1="180" y1="120" x2="220" y2="120" stroke="#14b8a6" stroke-width="1.5" stroke-dasharray="2,2"/>
          
          <!-- Suede Jacket Frame -->
          <path d="M 120,180 C 100,250 82,375 82,450 L 318,450 C 318,375 300,250 280,180 Z" fill="${color}"/>
          
          <!-- Gold zipper line down center -->
          <line x1="200" y1="135" x2="200" y2="450" stroke="#fbbf24" stroke-width="3" />
          <circle cx="200" cy="155" r="4.5" fill="#f59e0b" />
          
          <!-- Circular pocket snaps Left -->
          <circle cx="145" cy="295" r="6" fill="#042f2e" stroke="#111"/>
          <line x1="135" y1="295" x2="155" y2="295" stroke="#f59e0b" stroke-width="1.5"/>
          
          <!-- Right pockets -->
          <circle cx="255" cy="295" r="6" fill="#042f2e" stroke="#111"/>
          <line x1="245" y1="295" x2="265" y2="295" stroke="#f59e0b" stroke-width="1.5"/>
          
          <!-- Side stitching panels -->
          <path d="M 120,180 C 150,230 155,300 150,450" stroke="#042f2e" stroke-width="1.5" fill="none" opacity="0.4"/>
          <path d="M 280,180 C 250,230 245,300 250,450" stroke="#042f2e" stroke-width="1.5" fill="none" opacity="0.4"/>
        </svg>
      `;

    case "outfit-knit-sweater":
      return `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 450" width="100%" height="100%">
          <!-- Ribbed Cozy Collar -->
          <path d="M 160,115 C 160,85 240,85 240,115 L 225,145 L 175,145 Z" fill="${color}"/>
          <!-- Cable Knit texture lines on collar -->
          <line x1="170" y1="100" x2="185" y2="140" stroke="#f472b6" stroke-width="1.5"/>
          <line x1="185" y1="95" x2="195" y2="142" stroke="#f472b6" stroke-width="1.5"/>
          <line x1="200" y1="92" x2="200" y2="143" stroke="#f472b6" stroke-width="1.5"/>
          <line x1="215" y1="95" x2="205" y2="142" stroke="#f472b6" stroke-width="1.5"/>
          <line x1="230" y1="100" x2="215" y2="140" stroke="#f472b6" stroke-width="1.5"/>
          
          <!-- Outer Sweater knit body -->
          <path d="M 115,178 C 95,248 80,378 80,450 L 320,450 C 320,378 305,248 285,178 Z" fill="${color}"/>
          
          <!-- Cable patterns vertical details -->
          <path d="M 160,178 C 160,250 155,350 155,450" stroke="#db2777" stroke-width="3" fill="none" stroke-dasharray="15,10" opacity="0.7"/>
          <path d="M 200,178 C 200,250 200,350 200,450" stroke="#db2777" stroke-width="4.5" fill="none" stroke-dasharray="20,12" opacity="0.8"/>
          <path d="M 240,178 C 240,250 245,350 245,450" stroke="#db2777" stroke-width="3" fill="none" stroke-dasharray="15,10" opacity="0.7"/>
        </svg>
      `;

    case "outfit-sunny-varsity":
      return `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 450" width="100%" height="100%">
          <!-- Sporty striped athletic collar -->
          <path d="M 168,112 C 168,90 232,90 232,112 L 220,135 L 180,135 Z" fill="#1e293b"/>
          <path d="M 183,101 C 190,95 210,95 217,101" stroke="#f59e0b" stroke-width="2" fill="none"/>
          <path d="M 180,108 C 190,102 210,102 220,108" stroke="#f59e0b" stroke-width="1" fill="none"/>
          
          <!-- Bright Yellow/Amber Body -->
          <path d="M 130,195 C 130,265 140,365 140,450 L 260,450 C 260,365 270,265 270,195 Z" fill="${color}"/>
          
          <!-- Off-White Premium Leather Sleeves Left -->
          <path d="M 130,195 C 115,220 90,305 85,450 L 140,450 C 140,365 130,265 130,195 Z" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>
          <!-- Leather Sleeves Right -->
          <path d="M 270,195 C 285,220 310,305 315,450 L 260,450 C 260,365 270,265 270,195 Z" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>
          
          <!-- Snap circular athletic white buttons -->
          <circle cx="200" cy="180" r="5" fill="#f8fafc" stroke="#475569" stroke-width="1"/>
          <circle cx="200" cy="235" r="5" fill="#f8fafc" stroke="#475569" stroke-width="1"/>
          <circle cx="200" cy="290" r="5" fill="#f8fafc" stroke="#475569" stroke-width="1"/>
          <circle cx="200" cy="345" r="5" fill="#f8fafc" stroke="#475569" stroke-width="1"/>
          <circle cx="200" cy="400" r="5" fill="#f8fafc" stroke="#475569" stroke-width="1"/>
          
          <!-- Embroidered dynamic crest letter 'A' -->
          <text x="156" y="240" font-family="'Impact', Arial, sans-serif" font-size="28" fill="#f59e0b" stroke="#78350f" stroke-width="1">A</text>
        </svg>
      `;

    case "outfit-terracotta-blazer":
      return `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 450" width="100%" height="100%">
          <!-- Inner minimalist white crewneck Tee -->
          <path d="M 170,110 C 170,135 230,135 230,110 Z" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>
          <path d="M 172,112 C 172,130 228,130 228,112" stroke="#e5e7eb" stroke-width="2" fill="none"/>
          
          <!-- Terracotta Unstructured Blazer Body -->
          <path d="M 120,175 C 98,245 80,375 80,450 L 320,450 C 320,375 302,245 278,175 Z" fill="${color}"/>
          
          <!-- Gentle soft casual lapels Left -->
          <path d="M 200,165 L 140,230 L 115,215 L 165,130 Z" fill="#991b1b" stroke="#b91c1c" stroke-width="1"/>
          <!-- Gentle casual lapels Right -->
          <path d="M 200,165 L 260,230 L 285,215 L 235,130 Z" fill="#991b1b" stroke="#b91c1c" stroke-width="1"/>
          
          <!-- Open blazer drape line, casual drape -->
          <path d="M 200,165 Q 185,300 178,450" stroke="#7f1d1d" stroke-width="1.5" fill="none"/>
          <path d="M 200,165 Q 215,300 222,450" stroke="#7f1d1d" stroke-width="1.5" fill="none"/>
          
          <!-- Natural wooden horn button -->
          <circle cx="185" cy="305" r="4.5" fill="#78350f" stroke="#451a03" stroke-width="1"/>
        </svg>
      `;

    default:
      return `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 450" width="100%" height="100%">
          <rect x="100" y="100" width="200" height="300" rx="20" fill="${color}"/>
          <text x="200" y="250" font-family="sans-serif" font-size="20" fill="#fff" text-anchor="middle">Outfit Template</text>
        </svg>
      `;
  }
}

export function OutfitSVGRenderer({ id, className = "", width = "100%", height = "100%", primaryColor = "" }: SvgProps) {
  const svgString = getOutfitSvgString(id, primaryColor);
  return (
    <div 
      className={className} 
      style={{ width, height }}
      dangerouslySetInnerHTML={{ __html: svgString }}
    />
  );
}
