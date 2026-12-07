// Painted backgrounds for Brinewick. Every scene is drawn fresh each frame
// from plain canvas shapes, so the world can answer the story: the lantern
// catches light, the door swings open, the bell grows its rope and clapper.

function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function skyGradient(ctx, top, mid, low) {
  const g = ctx.createLinearGradient(0, 0, 0, 540);
  g.addColorStop(0, top);
  g.addColorStop(0.55, mid);
  g.addColorStop(1, low);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 540);
}

function paintStars(ctx, t, alpha) {
  const rand = seeded(712367);
  ctx.save();
  for (let i = 0; i < 130; i++) {
    const x = rand() * 1280;
    const y = rand() * 300;
    const tw = 0.45 + 0.55 * Math.abs(Math.sin(t * 0.7 + i * 1.7));
    ctx.globalAlpha = alpha * tw;
    ctx.fillStyle = '#fdf6dd';
    ctx.beginPath();
    ctx.arc(x, y, rand() * 1.6 + 0.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function paintMoon(ctx, x, y, r) {
  const halo = ctx.createRadialGradient(x, y, r * 0.4, x, y, r * 3.4);
  halo.addColorStop(0, 'rgba(253,240,200,0.5)');
  halo.addColorStop(1, 'rgba(253,240,200,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(x - r * 3.4, y - r * 3.4, r * 6.8, r * 6.8);
  ctx.fillStyle = '#f7ead0';
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(214,192,150,0.55)';
  for (const [dx, dy, cr] of [[-12, -6, 7], [10, 12, 5], [16, -14, 4], [-4, 18, 4]]) {
    ctx.beginPath();
    ctx.arc(x + dx, y + dy, cr, 0, Math.PI * 2);
    ctx.fill();
  }
}

function paintSea(ctx, t, horizonY, deep, glint) {
  const g = ctx.createLinearGradient(0, horizonY, 0, 540);
  g.addColorStop(0, deep);
  g.addColorStop(1, '#0a1c28');
  ctx.fillStyle = g;
  ctx.fillRect(0, horizonY, 1280, 540 - horizonY);
  const rand = seeded(99173);
  ctx.save();
  for (let i = 0; i < 90; i++) {
    const x = rand() * 1280;
    const y = horizonY + 8 + rand() * (520 - horizonY);
    const w = 14 + rand() * 46;
    const shimmer = 0.25 + 0.75 * Math.abs(Math.sin(t * 1.3 + i * 2.3));
    ctx.globalAlpha = 0.16 * shimmer;
    ctx.fillStyle = glint;
    ctx.fillRect(x, y, w, 2.2);
  }
  ctx.restore();
}

function paintFogBands(ctx, t, strength) {
  ctx.save();
  for (let i = 0; i < 5; i++) {
    const y = 250 + i * 52;
    const drift = ((t * (7 + i * 3) + i * 340) % 1700) - 420;
    const g = ctx.createRadialGradient(drift + 420, y, 40, drift + 420, y, 460);
    g.addColorStop(0, `rgba(226,235,238,${0.20 * strength})`);
    g.addColorStop(1, 'rgba(226,235,238,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, y - 90, 1280, 180);
  }
  ctx.restore();
}

function paintFerry(ctx, t, near) {
  const x = near ? 372 : 980;
  const y = near ? 330 : 318;
  const s = near ? 1.25 : 0.9;
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 0.8) * 2.5);
  ctx.scale(s, s);
  ctx.globalAlpha = near ? 0.96 : 0.55;
  ctx.fillStyle = '#12242f';
  ctx.beginPath();
  ctx.moveTo(-120, 26);
  ctx.lineTo(128, 26);
  ctx.lineTo(102, 52);
  ctx.lineTo(-92, 52);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(-86, -8, 168, 34);
  ctx.fillRect(-60, -34, 96, 28);
  ctx.fillRect(48, -58, 16, 52);
  ctx.fillStyle = 'rgba(200,214,220,0.5)';
  ctx.beginPath();
  ctx.ellipse(66, -66 - Math.sin(t * 2) * 3, 13, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 7; i++) {
    ctx.fillStyle = i % 2 ? '#ffd98a' : '#ffedb8';
    ctx.fillRect(-74 + i * 23, 2, 12, 13);
  }
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(-52, -20, 4.5, 0, Math.PI * 2);
  ctx.arc(-30, -20, 4.5, 0, Math.PI * 2);
  ctx.arc(-8, -20, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function plankFloor(ctx, y, tones) {
  for (let row = 0; row < 4; row++) {
    ctx.fillStyle = tones[row % tones.length];
    ctx.fillRect(0, y + row * 16, 1280, 16);
  }
  ctx.strokeStyle = 'rgba(20,12,6,0.45)';
  ctx.lineWidth = 2;
  for (let x = -40; x < 1320; x += 92) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 26, 540);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(0, y);
  ctx.lineTo(1280, y);
  ctx.stroke();
}

function paintLanternPost(ctx, t, lit) {
  ctx.fillStyle = '#1b2c38';
  ctx.fillRect(142, 238, 14, 252);
  ctx.fillRect(122, 484, 54, 12);
  ctx.beginPath();
  ctx.moveTo(149, 238);
  ctx.quadraticCurveTo(150, 196, 196, 192);
  ctx.lineWidth = 9;
  ctx.strokeStyle = '#1b2c38';
  ctx.stroke();
  const lx = 196;
  const ly = 232;
  if (lit) {
    const flicker = 0.9 + 0.1 * Math.sin(t * 9) * Math.sin(t * 3.7);
    const glow = ctx.createRadialGradient(lx, ly, 8, lx, ly, 240 * flicker);
    glow.addColorStop(0, 'rgba(255,205,110,0.75)');
    glow.addColorStop(0.35, 'rgba(255,180,80,0.28)');
    glow.addColorStop(1, 'rgba(255,170,70,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(lx - 260, ly - 260, 520, 520);
  }
  ctx.fillStyle = '#24384a';
  ctx.beginPath();
  ctx.moveTo(lx - 26, ly - 34);
  ctx.lineTo(lx + 26, ly - 34);
  ctx.lineTo(lx + 17, ly - 52);
  ctx.lineTo(lx - 17, ly - 52);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = lit ? '#ffe3a1' : '#5d7484';
  ctx.fillRect(lx - 19, ly - 32, 38, 52);
  if (lit) {
    ctx.fillStyle = '#fff6d8';
    ctx.beginPath();
    ctx.ellipse(lx, ly - 4, 8, 15 + Math.sin(t * 11) * 2, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#16242f';
  ctx.lineWidth = 4;
  ctx.strokeRect(lx - 19, ly - 32, 38, 52);
  ctx.beginPath();
  ctx.moveTo(lx, ly - 32);
  ctx.lineTo(lx, ly + 20);
  ctx.stroke();
}

function paintBarrel(ctx) {
  ctx.fillStyle = '#6d4a2a';
  ctx.beginPath();
  ctx.moveTo(276, 368);
  ctx.quadraticCurveTo(262, 430, 278, 486);
  ctx.lineTo(352, 486);
  ctx.quadraticCurveTo(368, 430, 354, 368);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(40,24,10,0.6)';
  ctx.lineWidth = 3;
  for (const x of [292, 315, 338]) {
    ctx.beginPath();
    ctx.moveTo(x, 368);
    ctx.quadraticCurveTo(x - 4, 430, x, 486);
    ctx.stroke();
  }
  ctx.strokeStyle = '#2e3d47';
  ctx.lineWidth = 7;
  for (const y of [392, 458]) {
    ctx.beginPath();
    ctx.moveTo(268, y);
    ctx.quadraticCurveTo(315, y + 10, 362, y);
    ctx.stroke();
  }
  ctx.fillStyle = '#8a6238';
  ctx.beginPath();
  ctx.ellipse(315, 368, 40, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c8d6dd';
  ctx.beginPath();
  ctx.moveTo(292, 362);
  ctx.quadraticCurveTo(315, 348, 340, 360);
  ctx.lineTo(352, 350);
  ctx.lineTo(348, 366);
  ctx.quadraticCurveTo(318, 374, 292, 362);
  ctx.fill();
}

function paintCrates(ctx) {
  const crate = (x, y, w, h, tone) => {
    ctx.fillStyle = tone;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = 'rgba(46,30,14,0.75)';
    ctx.lineWidth = 4;
    ctx.strokeRect(x, y, w, h);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y + h);
    ctx.moveTo(x + w, y);
    ctx.lineTo(x, y + h);
    ctx.stroke();
  };
  crate(462, 398, 128, 88, '#7d5a34');
  crate(486, 326, 104, 76, '#8d683c');
  ctx.fillStyle = '#5d7484';
  ctx.beginPath();
  ctx.ellipse(538, 322, 34, 9, 0, 0, Math.PI * 2);
  ctx.fill();
}

function paintBoathouseFront(ctx, t, doorOpen) {
  ctx.fillStyle = '#33505e';
  ctx.fillRect(618, 252, 252, 238);
  ctx.strokeStyle = 'rgba(14,28,38,0.5)';
  ctx.lineWidth = 3;
  for (let x = 640; x < 870; x += 34) {
    ctx.beginPath();
    ctx.moveTo(x, 252);
    ctx.lineTo(x, 490);
    ctx.stroke();
  }
  ctx.fillStyle = '#22384a';
  ctx.beginPath();
  ctx.moveTo(592, 258);
  ctx.lineTo(744, 168);
  ctx.lineTo(896, 258);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(246,207,125,0.25)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(592, 258);
  ctx.lineTo(744, 168);
  ctx.lineTo(896, 258);
  ctx.stroke();
  const winGlow = 0.75 + 0.25 * Math.sin(t * 2.1);
  ctx.fillStyle = `rgba(255,214,140,${winGlow})`;
  ctx.fillRect(640, 300, 44, 52);
  ctx.fillRect(796, 300, 44, 52);
  ctx.strokeStyle = '#16242f';
  ctx.lineWidth = 4;
  ctx.strokeRect(640, 300, 44, 52);
  ctx.strokeRect(796, 300, 44, 52);
  ctx.fillStyle = '#16242f';
  ctx.fillRect(672, 268, 104, 222);
  if (doorOpen) {
    ctx.fillStyle = '#0d1a26';
    ctx.fillRect(680, 276, 88, 214);
    ctx.fillStyle = '#7a4a2a';
    ctx.beginPath();
    ctx.moveTo(768, 276);
    ctx.lineTo(812, 292);
    ctx.lineTo(812, 490);
    ctx.lineTo(768, 490);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.fillStyle = '#7a4a2a';
    ctx.fillRect(680, 276, 88, 214);
    ctx.strokeStyle = 'rgba(40,22,8,0.65)';
    ctx.lineWidth = 3;
    for (const x of [702, 724, 746]) {
      ctx.beginPath();
      ctx.moveTo(x, 276);
      ctx.lineTo(x, 490);
      ctx.stroke();
    }
    ctx.fillStyle = '#e0a83c';
    ctx.beginPath();
    ctx.arc(752, 392, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2e3d47';
    ctx.fillRect(744, 352, 16, 24);
  }
  ctx.fillStyle = '#e8d9b0';
  ctx.fillRect(688, 232, 72, 26);
  ctx.fillStyle = '#33505e';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('BOATS', 724, 250);
}

function paintBellFrame(ctx, t, state) {
  ctx.strokeStyle = '#4a3421';
  ctx.lineWidth = 16;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(1084, 490);
  ctx.lineTo(1104, 168);
  ctx.moveTo(1196, 490);
  ctx.lineTo(1176, 168);
  ctx.moveTo(1072, 168);
  ctx.lineTo(1208, 168);
  ctx.stroke();
  const sway = state.bellSwing > 0 ? Math.sin(t * 6) * 0.16 * state.bellSwing : Math.sin(t * 0.9) * 0.012;
  ctx.save();
  ctx.translate(1140, 176);
  ctx.rotate(sway);
  ctx.fillStyle = '#8a6d3b';
  ctx.fillRect(-8, 0, 16, 22);
  const bellGrad = ctx.createLinearGradient(-52, 20, 52, 20);
  bellGrad.addColorStop(0, '#a87f2e');
  bellGrad.addColorStop(0.45, '#e8bc5a');
  bellGrad.addColorStop(1, '#8a6420');
  ctx.fillStyle = bellGrad;
  ctx.beginPath();
  ctx.moveTo(-30, 22);
  ctx.quadraticCurveTo(-34, 78, -54, 104);
  ctx.lineTo(54, 104);
  ctx.quadraticCurveTo(34, 78, 30, 22);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#6d4f16';
  ctx.fillRect(-56, 100, 112, 12);
  if (state.clapperFixed) {
    ctx.fillStyle = '#3d4a54';
    ctx.beginPath();
    ctx.arc(0, 124, 13, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  if (state.ropeFixed) {
    ctx.strokeStyle = '#c9a86a';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(1140, 282);
    ctx.quadraticCurveTo(1152, 380, 1144, 452);
    ctx.stroke();
    ctx.fillStyle = '#a9854c';
    ctx.beginPath();
    ctx.arc(1144, 458, 10, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.strokeStyle = 'rgba(201,168,106,0.75)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(1140, 282);
    ctx.quadraticCurveTo(1146, 320, 1138, 344);
    ctx.stroke();
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(1138, 344);
      ctx.lineTo(1128 + i * 7, 360 + (i % 2) * 6);
      ctx.stroke();
    }
  }
}

export function paintPier(ctx, t, state) {
  if (state.ending) {
    skyGradient(ctx, '#7fb2c9', '#f2c98a', '#f7e3b8');
    paintMoon(ctx, 180, 92, 30);
  } else {
    skyGradient(ctx, '#12283e', '#1d4e5f', '#c97e4a');
    paintStars(ctx, t, 0.9);
    paintMoon(ctx, 180, 92, 34);
  }
  ctx.fillStyle = 'rgba(18,36,47,0.85)';
  ctx.beginPath();
  ctx.moveTo(0, 330);
  ctx.quadraticCurveTo(220, 282, 470, 322);
  ctx.quadraticCurveTo(700, 352, 1280, 318);
  ctx.lineTo(1280, 380);
  ctx.lineTo(0, 380);
  ctx.closePath();
  ctx.fill();
  paintSea(ctx, t, 344, state.ending ? '#3d7d94' : '#17404f', state.ending ? '#ffe9bb' : '#ffd98a');
  paintFerry(ctx, t, state.ending);
  if (!state.ending) paintFogBands(ctx, t, state.lanternLit ? 0.55 : 1);
  plankFloor(ctx, 452, ['#5d4630', '#54402c', '#634c34', '#4e3a28']);
  paintBoathouseFront(ctx, t, state.doorOpen);
  paintLanternPost(ctx, t, state.lanternLit);
  paintBarrel(ctx);
  paintCrates(ctx);
  ctx.fillStyle = '#2e3d47';
  ctx.beginPath();
  ctx.moveTo(872, 490);
  ctx.lineTo(884, 438);
  ctx.quadraticCurveTo(906, 424, 928, 438);
  ctx.lineTo(940, 490);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#41586a';
  ctx.beginPath();
  ctx.ellipse(906, 436, 30, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  paintBellFrame(ctx, t, state);
  if (state.lanternLit && !state.ending) {
    const beam = ctx.createLinearGradient(196, 232, 980, 330);
    beam.addColorStop(0, 'rgba(255,214,140,0.20)');
    beam.addColorStop(1, 'rgba(255,214,140,0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(196, 214);
    ctx.lineTo(1010, 300);
    ctx.lineTo(1010, 386);
    ctx.lineTo(196, 252);
    ctx.closePath();
    ctx.fill();
  }
}

export function paintBoathouse(ctx, t, state) {
  skyGradient(ctx, '#2a3d4a', '#24384a', '#1a2c3a');
  ctx.strokeStyle = 'rgba(10,20,30,0.55)';
  ctx.lineWidth = 3;
  for (let x = 40; x < 1280; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 470);
    ctx.stroke();
  }
  ctx.fillStyle = '#0d1a26';
  ctx.fillRect(512, 66, 256, 168);
  const winG = ctx.createLinearGradient(0, 66, 0, 234);
  winG.addColorStop(0, '#1d4e5f');
  winG.addColorStop(1, '#c97e4a');
  ctx.fillStyle = winG;
  ctx.fillRect(524, 78, 232, 144);
  paintMoon(ctx, 690, 118, 20);
  ctx.strokeStyle = '#16242f';
  ctx.lineWidth = 8;
  ctx.strokeRect(524, 78, 232, 144);
  ctx.beginPath();
  ctx.moveTo(640, 78);
  ctx.lineTo(640, 222);
  ctx.moveTo(524, 150);
  ctx.lineTo(756, 150);
  ctx.stroke();
  plankFloor(ctx, 470, ['#4e3a28', '#463423', '#54402c', '#3e2f20']);
  ctx.fillStyle = '#5d2f2f';
  ctx.beginPath();
  ctx.ellipse(620, 508, 300, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(620, 508, 262, 17, 0, 0, Math.PI * 2);
  ctx.stroke();
  // Hanging lamp
  ctx.strokeStyle = '#16242f';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(640, 0);
  ctx.lineTo(640, 52);
  ctx.stroke();
  const lampGlow = ctx.createRadialGradient(640, 84, 6, 640, 84, 330);
  lampGlow.addColorStop(0, 'rgba(255,214,140,0.55)');
  lampGlow.addColorStop(1, 'rgba(255,214,140,0)');
  ctx.fillStyle = lampGlow;
  ctx.fillRect(300, 0, 680, 420);
  ctx.fillStyle = '#ffe3a1';
  ctx.beginPath();
  ctx.arc(640, 84, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#24384a';
  ctx.beginPath();
  ctx.moveTo(606, 74);
  ctx.lineTo(674, 74);
  ctx.lineTo(654, 48);
  ctx.lineTo(626, 48);
  ctx.closePath();
  ctx.fill();
  // Stove
  ctx.fillStyle = '#232d36';
  ctx.fillRect(150, 330, 104, 132);
  ctx.fillRect(186, 190, 30, 142);
  ctx.fillStyle = '#39485a';
  ctx.fillRect(138, 318, 128, 16);
  const fire = 0.8 + 0.2 * Math.sin(t * 7.3);
  ctx.fillStyle = `rgba(255,150,60,${fire})`;
  ctx.beginPath();
  ctx.ellipse(202, 408, 30, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.ellipse(202, 414, 16, 13 + Math.sin(t * 9) * 3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#10181f';
  ctx.lineWidth = 5;
  ctx.strokeRect(168, 378, 68, 58);
  ctx.fillStyle = '#8a6238';
  ctx.fillRect(120, 462, 70, 14);
  ctx.fillRect(128, 446, 58, 14);
  // Workbench
  ctx.fillStyle = '#6d4a2a';
  ctx.fillRect(428, 386, 292, 22);
  ctx.fillRect(448, 408, 22, 80);
  ctx.fillRect(678, 408, 22, 80);
  ctx.fillRect(448, 448, 252, 14);
  ctx.fillStyle = '#8a6238';
  ctx.fillRect(452, 362, 90, 24);
  ctx.fillStyle = '#b9c4cc';
  ctx.fillRect(586, 372, 54, 8);
  ctx.fillRect(632, 362, 12, 18);
  ctx.fillStyle = '#c0392b';
  ctx.fillRect(560, 352, 10, 34);
  if (!state.gotRope) {
    ctx.strokeStyle = '#c9a86a';
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.arc(676, 364, 24, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#a9854c';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(676, 364, 13, 0, Math.PI * 2);
    ctx.stroke();
  }
  // Bottle shelf
  ctx.fillStyle = '#6d4a2a';
  ctx.fillRect(796, 262, 208, 14);
  ctx.fillRect(796, 186, 208, 14);
  const bottleCols = ['#2e7d6b', '#7a4a8a', '#b87333', '#33608a', '#8a3b3b', '#4a7a3b'];
  bottleCols.forEach((col, i) => {
    const bx = 818 + i * 32;
    ctx.fillStyle = col;
    ctx.fillRect(bx, 226, 20, 36);
    ctx.fillRect(bx + 6, 212, 8, 16);
    const bx2 = 830 + i * 30;
    ctx.fillRect(bx2, 152, 17, 34);
    ctx.fillRect(bx2 + 5, 140, 7, 14);
  });
  // Ladder
  ctx.strokeStyle = '#8a6238';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(1104, 488);
  ctx.lineTo(1124, 96);
  ctx.moveTo(1164, 488);
  ctx.lineTo(1180, 96);
  ctx.stroke();
  ctx.lineWidth = 7;
  for (let i = 0; i < 9; i++) {
    const y = 452 - i * 42;
    const lx = 1104 + (488 - y) * 0.051;
    ctx.beginPath();
    ctx.moveTo(lx, y);
    ctx.lineTo(lx + 58, y - 2);
    ctx.stroke();
  }
  ctx.fillStyle = '#101e2a';
  ctx.fillRect(1088, 58, 128, 44);
  ctx.strokeStyle = '#8a6238';
  ctx.lineWidth = 6;
  ctx.strokeRect(1088, 58, 128, 44);
  // Door back
  ctx.fillStyle = '#7a4a2a';
  ctx.fillRect(30, 306, 72, 182);
  ctx.strokeStyle = 'rgba(40,22,8,0.65)';
  ctx.lineWidth = 3;
  ctx.strokeRect(30, 306, 72, 182);
  ctx.fillStyle = '#e0a83c';
  ctx.beginPath();
  ctx.arc(90, 402, 6, 0, Math.PI * 2);
  ctx.fill();
  // Upturned boat hull
  ctx.fillStyle = '#33505e';
  ctx.beginPath();
  ctx.moveTo(300, 470);
  ctx.quadraticCurveTo(360, 408, 470, 470);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(246,207,125,0.4)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(300, 470);
  ctx.quadraticCurveTo(360, 408, 470, 470);
  ctx.stroke();
}

export function paintRoof(ctx, t, state) {
  skyGradient(ctx, '#10253c', '#1d4e5f', '#d98a4e');
  paintStars(ctx, t, 0.85);
  paintMoon(ctx, 1120, 84, 30);
  paintSea(ctx, t, 300, '#17404f', '#ffd98a');
  paintFerry(ctx, t, false);
  paintFogBands(ctx, t, 0.8);
  ctx.fillStyle = 'rgba(18,36,47,0.9)';
  ctx.beginPath();
  ctx.moveTo(0, 330);
  ctx.quadraticCurveTo(300, 292, 640, 322);
  ctx.lineTo(1280, 306);
  ctx.lineTo(1280, 360);
  ctx.lineTo(0, 360);
  ctx.closePath();
  ctx.fill();
  // Roof slope
  const roofG = ctx.createLinearGradient(0, 330, 0, 540);
  roofG.addColorStop(0, '#3d5a6b');
  roofG.addColorStop(1, '#22384a');
  ctx.fillStyle = roofG;
  ctx.beginPath();
  ctx.moveTo(0, 540);
  ctx.lineTo(0, 430);
  ctx.lineTo(1280, 372);
  ctx.lineTo(1280, 540);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(12,24,34,0.55)';
  ctx.lineWidth = 3;
  for (let row = 0; row < 5; row++) {
    const y = 428 - row * 4 + row * 26;
    ctx.beginPath();
    ctx.moveTo(0, y + 14);
    ctx.lineTo(1280, y - 44);
    ctx.stroke();
    for (let x = (row % 2) * 40; x < 1280; x += 80) {
      ctx.beginPath();
      ctx.moveTo(x, y + 14 - x * 0.045);
      ctx.lineTo(x, y + 38 - x * 0.045);
      ctx.stroke();
    }
  }
  // Chimney with smoke
  ctx.fillStyle = '#6b4a4a';
  ctx.fillRect(186, 238, 84, 196);
  ctx.fillStyle = '#7d5858';
  ctx.fillRect(174, 222, 108, 22);
  ctx.strokeStyle = 'rgba(40,20,20,0.4)';
  ctx.lineWidth = 2;
  for (let y = 262; y < 430; y += 26) {
    ctx.beginPath();
    ctx.moveTo(186, y);
    ctx.lineTo(270, y);
    ctx.stroke();
  }
  for (let i = 0; i < 4; i++) {
    const p = (t * 0.16 + i * 0.25) % 1;
    ctx.globalAlpha = 0.35 * (1 - p);
    ctx.fillStyle = '#dfe9ec';
    ctx.beginPath();
    ctx.ellipse(228 + p * 90, 210 - p * 120, 16 + p * 30, 11 + p * 18, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  // Gull nest
  ctx.save();
  ctx.translate(640, 408);
  const rand = seeded(4242);
  for (let i = 0; i < 42; i++) {
    const a = rand() * Math.PI * 2;
    const r = 26 + rand() * 74;
    ctx.strokeStyle = i % 3 ? '#7a5c34' : '#96743f';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r * 0.34);
    ctx.lineTo(Math.cos(a + 0.7) * (r + 16), Math.sin(a + 0.7) * r * 0.34 - 4);
    ctx.stroke();
  }
  ctx.fillStyle = '#5d4630';
  ctx.beginPath();
  ctx.ellipse(0, 4, 78, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  if (!state.gotClapper) {
    const glint = 0.6 + 0.4 * Math.sin(t * 3.2);
    ctx.fillStyle = '#4a5a66';
    ctx.beginPath();
    ctx.arc(8, -12, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#8a6d3b';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(8, -28);
    ctx.lineTo(8, -44);
    ctx.stroke();
    ctx.globalAlpha = glint;
    ctx.fillStyle = '#fff3cf';
    ctx.beginPath();
    ctx.arc(2, -19, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  ctx.restore();
  // Ladder top
  ctx.strokeStyle = '#8a6238';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(1136, 492);
  ctx.lineTo(1146, 356);
  ctx.moveTo(1196, 492);
  ctx.lineTo(1202, 356);
  ctx.stroke();
  ctx.lineWidth = 7;
  for (let i = 0; i < 3; i++) {
    const y = 462 - i * 40;
    ctx.beginPath();
    ctx.moveTo(1138 + i * 3, y);
    ctx.lineTo(1198 + i * 2, y);
    ctx.stroke();
  }
}
