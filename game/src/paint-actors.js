// The cast of Brinewick, drawn from shapes: Wren the ferryman's apprentice,
// Captain Brine the harbour cat, and the gull who started all the trouble.

export function paintWren(ctx, t, wren) {
  const { x, y, facing, walking } = wren;
  const stride = walking ? Math.sin(t * 11) : 0;
  const bob = walking ? Math.abs(Math.sin(t * 11)) * 4 : Math.sin(t * 1.8) * 1.4;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing, 1);
  ctx.fillStyle = 'rgba(6,14,20,0.4)';
  ctx.beginPath();
  ctx.ellipse(0, 4, 34, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.translate(0, -bob);
  // Boots and legs
  ctx.strokeStyle = '#2e3d47';
  ctx.lineWidth = 13;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-4, -52);
  ctx.lineTo(-4 + stride * 17, -8);
  ctx.moveTo(7, -52);
  ctx.lineTo(7 - stride * 17, -8);
  ctx.stroke();
  ctx.fillStyle = '#1d2c38';
  ctx.fillRect(-14 + stride * 17, -12, 22, 9);
  ctx.fillRect(-3 - stride * 17, -12, 22, 9);
  // Long harbour coat
  const coat = ctx.createLinearGradient(0, -138, 0, -44);
  coat.addColorStop(0, '#2e7d8c');
  coat.addColorStop(1, '#1d5563');
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(-19, -132);
  ctx.quadraticCurveTo(0, -142, 19, -132);
  ctx.lineTo(25, -48);
  ctx.quadraticCurveTo(0, -38, -25, -48);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e0a83c';
  for (const by of [-112, -94, -76]) {
    ctx.beginPath();
    ctx.arc(3, by, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(10,30,38,0.6)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(3, -130);
  ctx.lineTo(3, -46);
  ctx.stroke();
  // Satchel
  ctx.fillStyle = '#8a5a2e';
  ctx.fillRect(-30, -84, 24, 28);
  ctx.fillStyle = '#6d4520';
  ctx.fillRect(-30, -84, 24, 10);
  ctx.strokeStyle = '#6d4520';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-18, -84);
  ctx.lineTo(12, -128);
  ctx.stroke();
  // Arms swing against the stride
  ctx.strokeStyle = '#256b7a';
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.moveTo(-15, -124);
  ctx.lineTo(-24 - stride * 10, -78);
  ctx.moveTo(16, -124);
  ctx.lineTo(25 + stride * 10, -78);
  ctx.stroke();
  ctx.fillStyle = '#e8b48c';
  ctx.beginPath();
  ctx.arc(-25 - stride * 10, -74, 6.5, 0, Math.PI * 2);
  ctx.arc(26 + stride * 10, -74, 6.5, 0, Math.PI * 2);
  ctx.fill();
  // Scarf, trailing in the harbour wind
  const flutter = Math.sin(t * 5.2) * 5;
  ctx.fillStyle = '#d97b36';
  ctx.beginPath();
  ctx.moveTo(-13, -140);
  ctx.quadraticCurveTo(-38, -132 + flutter, -46, -112 + flutter);
  ctx.quadraticCurveTo(-30, -112, -14, -122);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(0, -136, 17, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  // Head, hair bun and harbour cap
  ctx.fillStyle = '#e8b48c';
  ctx.beginPath();
  ctx.arc(2, -156, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4a2e1c';
  ctx.beginPath();
  ctx.arc(-13, -166, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -162, 17, Math.PI * 0.95, Math.PI * 2.05);
  ctx.quadraticCurveTo(2, -146, -15, -150);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c95f2e';
  ctx.beginPath();
  ctx.ellipse(2, -170, 19, 8, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-17, -172, 38, 5);
  ctx.fillStyle = '#16222e';
  ctx.beginPath();
  ctx.arc(11, -156, 2.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#a86a44';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(12, -148, 5, 0.2, 1.5);
  ctx.stroke();
  ctx.restore();
}

export function paintCaptainBrine(ctx, t, x, y, mood) {
  const blink = Math.sin(t * 0.9) > 0.985;
  const tailSway = Math.sin(t * 2.2) * (mood === 'annoyed' ? 16 : 8);
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = 'rgba(6,14,20,0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 3, 40, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  // Tail curling round the bollard
  ctx.strokeStyle = '#3a3f4a';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(26, -16);
  ctx.quadraticCurveTo(58, -8, 52 + tailSway, -44);
  ctx.stroke();
  ctx.strokeStyle = '#e8e2d4';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(52 + tailSway, -44);
  ctx.lineTo(50 + tailSway * 1.15, -58);
  ctx.stroke();
  // Sitting body, chest out like an officer
  const fur = ctx.createLinearGradient(0, -104, 0, 0);
  fur.addColorStop(0, '#4a505e');
  fur.addColorStop(1, '#2f343f');
  ctx.fillStyle = fur;
  ctx.beginPath();
  ctx.moveTo(-30, 0);
  ctx.quadraticCurveTo(-36, -62, -14, -88);
  ctx.quadraticCurveTo(0, -98, 16, -88);
  ctx.quadraticCurveTo(36, -60, 30, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8e2d4';
  ctx.beginPath();
  ctx.moveTo(-11, -84);
  ctx.quadraticCurveTo(2, -70, 13, -84);
  ctx.quadraticCurveTo(10, -30, 2, -6);
  ctx.quadraticCurveTo(-8, -32, -11, -84);
  ctx.fill();
  ctx.fillStyle = '#2f343f';
  ctx.fillRect(-16, -34, 10, 34);
  ctx.fillRect(8, -34, 10, 34);
  ctx.fillStyle = '#e8e2d4';
  ctx.beginPath();
  ctx.ellipse(-11, -2, 10, 5, 0, 0, Math.PI * 2);
  ctx.ellipse(13, -2, 10, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  // A captain's brass bell on a red collar
  ctx.strokeStyle = '#a83a32';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(1, -92, 19, 0.25, Math.PI - 0.25);
  ctx.stroke();
  ctx.fillStyle = '#e0a83c';
  ctx.beginPath();
  ctx.arc(1, -72, 7, 0, Math.PI * 2);
  ctx.fill();
  // Head with one torn ear
  ctx.fillStyle = '#454c5a';
  ctx.beginPath();
  ctx.arc(1, -112, 25, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-21, -126);
  ctx.lineTo(-27, -152);
  ctx.lineTo(-4, -134);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(23, -126);
  ctx.lineTo(27, -146);
  ctx.lineTo(15, -140);
  ctx.lineTo(8, -133);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c98a8a';
  ctx.beginPath();
  ctx.moveTo(-19, -130);
  ctx.lineTo(-23, -144);
  ctx.lineTo(-10, -133);
  ctx.closePath();
  ctx.fill();
  if (blink || mood === 'pleased') {
    ctx.strokeStyle = '#16222e';
    ctx.lineWidth = 3;
    for (const ex of [-10, 13]) {
      ctx.beginPath();
      ctx.arc(ex, -114, 6, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }
  } else {
    ctx.fillStyle = '#9fd66b';
    ctx.beginPath();
    ctx.ellipse(-10, -114, 6, 7, 0, 0, Math.PI * 2);
    ctx.ellipse(13, -114, 6, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#16222e';
    ctx.fillRect(-11.4, -120, 2.8, 12);
    ctx.fillRect(11.6, -120, 2.8, 12);
  }
  ctx.fillStyle = '#c98a8a';
  ctx.beginPath();
  ctx.moveTo(-3, -104);
  ctx.lineTo(5, -104);
  ctx.lineTo(1, -99);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(232,226,212,0.8)';
  ctx.lineWidth = 1.8;
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(1 + s * 12, -102 + i * 4);
      ctx.lineTo(1 + s * 34, -106 + i * 6);
      ctx.stroke();
    }
  }
  ctx.restore();
}

export function paintGull(ctx, t, x, y, fed) {
  const hop = fed ? 0 : Math.abs(Math.sin(t * 2.6)) * 5;
  const peck = fed ? Math.max(0, Math.sin(t * 6)) * 14 : 0;
  ctx.save();
  ctx.translate(x, y - hop);
  ctx.fillStyle = 'rgba(6,14,20,0.3)';
  ctx.beginPath();
  ctx.ellipse(0, 4 + hop, 34, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d97b36';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-6, -16);
  ctx.lineTo(-8, 0);
  ctx.moveTo(10, -16);
  ctx.lineTo(13, 0);
  ctx.stroke();
  const body = ctx.createLinearGradient(0, -58, 0, -8);
  body.addColorStop(0, '#fdfbf4');
  body.addColorStop(1, '#cfd8dc');
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.ellipse(0, -34, 42, 25, -0.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#aebfc7';
  ctx.beginPath();
  ctx.ellipse(4, -40, 30, 15, -0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8fa5b0';
  ctx.beginPath();
  ctx.moveTo(34, -44);
  ctx.lineTo(62, -34);
  ctx.lineTo(36, -26);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.translate(-34, -52);
  ctx.rotate(peck * 0.02);
  ctx.fillStyle = '#fdfbf4';
  ctx.beginPath();
  ctx.arc(0, 0, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8a13c';
  ctx.beginPath();
  ctx.moveTo(-13, -2);
  ctx.lineTo(-38, 3 + peck * 0.4);
  ctx.lineTo(-12, 7);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c0392b';
  ctx.beginPath();
  ctx.arc(-26, 4 + peck * 0.3, 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#16222e';
  ctx.beginPath();
  ctx.arc(-5, -5, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  if (fed) {
    ctx.fillStyle = '#9fb8c4';
    ctx.beginPath();
    ctx.ellipse(-58, 0, 22, 7, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-38, -2);
    ctx.lineTo(-26, -10);
    ctx.lineTo(-28, 4);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}
