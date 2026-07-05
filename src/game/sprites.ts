export type PixelSprite = number[][];

export const SPRITE_SCALE = 2;

function flipSprite(sprite: PixelSprite): PixelSprite {
  return sprite.map((row) => [...row].reverse());
}

function makeSprite(rows: string[]): PixelSprite {
  return rows.map((row) => row.split('').map((c) => parseInt(c, 16)));
}

const mechaIdleP1 = makeSprite([
  '00002222220000',
  '00022222222000',
  '00222333322200',
  '02233344333220',
  '02334555543320',
  '02233455433220',
  '00223344332200',
  '00022333322000',
  '00111111111100',
  '01111155111110',
  '11115555551111',
  '11155555555111',
  '11115555551111',
  '01111155111110',
  '00111111111100',
  '00110000001100',
  '00110000001100',
  '01110000011100',
  '01110000011100',
  '11110000011110',
  '11110000011110',
  '22220000022220',
  '22220000022220',
  '02220000022200',
]);

const mechaWalk1P1 = makeSprite([
  '00002222220000',
  '00022222222000',
  '00222333322200',
  '02233344333220',
  '02334555543320',
  '02233455433220',
  '00223344332200',
  '00022333322000',
  '00111111111100',
  '01111155111110',
  '11115555551111',
  '11155555555111',
  '11115555551111',
  '01111155111110',
  '00111111111100',
  '00011100111000',
  '00111100111100',
  '01111000011110',
  '11110000001111',
  '22220000000222',
  '22200000000222',
  '02200000000022',
  '00000000000000',
  '00000000000000',
]);

const mechaWalk2P1 = makeSprite([
  '00002222220000',
  '00022222222000',
  '00222333322200',
  '02233344333220',
  '02334555543320',
  '02233455433220',
  '00223344332200',
  '00022333322000',
  '00111111111100',
  '01111155111110',
  '11115555551111',
  '11155555555111',
  '11115555551111',
  '01111155111110',
  '00111111111100',
  '00110000001100',
  '01110000001110',
  '11110000001111',
  '22220000011110',
  '00222000111100',
  '00022221110000',
  '00002222200000',
  '00000000000000',
  '00000000000000',
]);

const mechaJumpP1 = makeSprite([
  '00002222220000',
  '00022222222000',
  '00222333322200',
  '02233344333220',
  '02334555543320',
  '02233455433220',
  '00223344332200',
  '00022333322000',
  '01111111111110',
  '11111555511111',
  '11155555555111',
  '01155555555110',
  '00115555551100',
  '00011111111000',
  '00001111110000',
  '00011100111000',
  '00111000011100',
  '01110000001110',
  '11100000000111',
  '22000000000022',
  '00000000000000',
  '00000000000000',
  '00000000000000',
  '00000000000000',
]);

const mechaAttack1P1 = makeSprite([
  '00002222220000',
  '00022222222000',
  '00222333322200',
  '02233344333220',
  '02334555543320',
  '02233455433220',
  '00223344332200',
  '00022333322000',
  '00111111111155',
  '01111155111555',
  '11115555555550',
  '11155555555500',
  '111155555511110',
  '01111155111110',
  '00111111111100',
  '00110000001100',
  '00110000001100',
  '01110000011100',
  '01110000011100',
  '11110000011110',
  '11110000011110',
  '22220000022220',
  '22220000022220',
  '02220000022200',
]);

const mechaAttack2P1 = makeSprite([
  '00002222220000',
  '00022222222000',
  '00222333322200',
  '02233344333220',
  '02334555543320',
  '02233455433220',
  '00223344332200',
  '00022333322000',
  '00111111111100',
  '01111155111115555',
  '111155555511155555',
  '1115555555511155550',
  '111155555511115500',
  '01111155111115550',
  '0011111111115500',
  '00110000001100',
  '00110000001100',
  '01110000011100',
  '01110000011100',
  '11110000011110',
  '11110000011110',
  '22220000022220',
  '22220000022220',
  '02220000022200',
]);

const mechaAttack3P1 = makeSprite([
  '00002222220000',
  '00022222222000',
  '00222333322200',
  '02233344333220',
  '02334555543320',
  '02233455433220',
  '00223344332200',
  '00022333322000',
  '00111111111100',
  '01111155111110',
  '111155555511555',
  '111555555555555',
  '111155555511555',
  '01111155111110',
  '00111111111100',
  '00110000001100',
  '00110000001100',
  '01110000011100',
  '01110000011100',
  '11110000011110',
  '11110000011110',
  '22220000022220',
  '22220000022220',
  '02220000022200',
]);

const mechaDefendP1 = makeSprite([
  '00000222220000',
  '00002222220000',
  '00022233322000',
  '00222344332200',
  '02223455543220',
  '02233455543320',
  '00223344332200',
  '00022333322000',
  '50111111111105',
  '55111155111155',
  '55115555551155',
  '55155555555155',
  '55115555551155',
  '55111155111155',
  '50111111111105',
  '00110000001100',
  '00110000001100',
  '01110000011100',
  '01110000011100',
  '11110000011110',
  '11110000011110',
  '22220000022220',
  '22220000022220',
  '02220000022200',
]);

const mechaHurtP1 = makeSprite([
  '00002222220000',
  '00022222222000',
  '00222333322200',
  '02233344333220',
  '02334555543320',
  '02233455433220',
  '00223344332200',
  '00022333322000',
  '00111111111100',
  '01011155111010',
  '10115555551101',
  '10155555555101',
  '10115555551101',
  '01011155111010',
  '00111111111100',
  '00110000001100',
  '00110000001100',
  '01010000010100',
  '01010000010100',
  '10100000010100',
  '10100000010100',
  '20200000020200',
  '20200000020200',
  '02020000020200',
]);

function createP2Sprite(sprite: PixelSprite): PixelSprite {
  return sprite.map((row) =>
    row.map((pixel) => {
      if (pixel === 1) return 6;
      if (pixel === 2) return 7;
      if (pixel === 3) return 8;
      return pixel;
    })
  );
}

const paletteP1 = [
  'transparent',
  '#ff6b35',
  '#9d4edd',
  '#ffbe0b',
  '#ffd6a5',
  '#00f5d4',
  '#3a86ff',
  '#3a0ca3',
  '#00f5d4',
];

const paletteP2 = [
  'transparent',
  '#3a86ff',
  '#3a0ca3',
  '#00f5d4',
  '#a0c4ff',
  '#ff006e',
  '#ff6b35',
  '#9d4edd',
  '#ffbe0b',
];

export const MECHA_SPRITES_P1 = {
  idle: [mechaIdleP1, mechaIdleP1],
  walk: [mechaWalk1P1, mechaIdleP1, mechaWalk2P1, mechaIdleP1],
  jump: [mechaJumpP1],
  attack: [mechaAttack1P1, mechaAttack2P1, mechaAttack3P1],
  defend: [mechaDefendP1],
  hurt: [mechaHurtP1],
  dead: [mechaHurtP1],
};

export const MECHA_SPRITES_P2 = {
  idle: MECHA_SPRITES_P1.idle.map(createP2Sprite),
  walk: MECHA_SPRITES_P1.walk.map(createP2Sprite),
  jump: MECHA_SPRITES_P1.jump.map(createP2Sprite),
  attack: MECHA_SPRITES_P1.attack.map(createP2Sprite),
  defend: MECHA_SPRITES_P1.defend.map(createP2Sprite),
  hurt: MECHA_SPRITES_P1.hurt.map(createP2Sprite),
  dead: MECHA_SPRITES_P1.dead.map(createP2Sprite),
};

export function getPalette(player: 1 | 2) {
  return player === 1 ? paletteP1 : paletteP2;
}

export function drawPixelSprite(
  ctx: CanvasRenderingContext2D,
  sprite: PixelSprite,
  x: number,
  y: number,
  palette: string[],
  scale: number = SPRITE_SCALE,
  flip: boolean = false
) {
  const s = flip ? flipSprite(sprite) : sprite;
  for (let row = 0; row < s.length; row++) {
    for (let col = 0; col < s[row].length; col++) {
      const colorIdx = s[row][col];
      if (colorIdx === 0) continue;
      const color = palette[colorIdx];
      if (!color || color === 'transparent') continue;
      ctx.fillStyle = color;
      ctx.fillRect(
        Math.floor(x + col * scale),
        Math.floor(y + row * scale),
        scale,
        scale
      );
    }
  }
}

export function drawBackground(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  groundY: number
) {
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, '#0f0f23');
  gradient.addColorStop(0.5, '#1a1a2e');
  gradient.addColorStop(1, '#16213e');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = '#ffffff';
  const stars = [
    [50, 30], [120, 80], [200, 40], [280, 90], [350, 60],
    [420, 100], [500, 50], [580, 85], [650, 35], [720, 70],
    [780, 45], [90, 120], [170, 150], [300, 130], [480, 160],
    [600, 140], [700, 170], [30, 170], [250, 180], [550, 190],
  ];
  stars.forEach(([sx, sy]) => {
    ctx.fillRect(sx, sy, 2, 2);
  });

  ctx.fillStyle = '#1a1a3e';
  const buildingsFar = [
    [0, 280, 60, 140],
    [80, 260, 50, 160],
    [150, 290, 70, 130],
    [240, 250, 45, 170],
    [310, 275, 65, 145],
    [400, 265, 55, 155],
    [480, 285, 75, 135],
    [580, 255, 50, 165],
    [660, 280, 60, 140],
    [740, 270, 60, 150],
  ];
  buildingsFar.forEach(([bx, by, bw, bh]) => {
    ctx.fillRect(bx, by, bw, bh);
  });

  ctx.fillStyle = '#252550';
  const buildingsMid = [
    [20, 320, 80, 100],
    [120, 300, 60, 120],
    [200, 330, 90, 90],
    [320, 310, 70, 110],
    [420, 325, 85, 95],
    [530, 305, 65, 115],
    [620, 335, 75, 85],
    [720, 315, 80, 105],
  ];
  buildingsMid.forEach(([bx, by, bw, bh]) => {
    ctx.fillRect(bx, by, bw, bh);
    ctx.fillStyle = '#ffbe0b';
    for (let wy = by + 10; wy < by + bh - 10; wy += 15) {
      for (let wx = bx + 8; wx < bx + bw - 8; wx += 12) {
        if (Math.random() > 0.4) {
          ctx.fillRect(wx, wy, 4, 6);
        }
      }
    }
    ctx.fillStyle = '#252550';
  });

  ctx.fillStyle = '#2d2d44';
  ctx.fillRect(0, groundY, width, height - groundY);

  ctx.fillStyle = '#3d3d5c';
  for (let gx = 0; gx < width; gx += 16) {
    ctx.fillRect(gx, groundY, 8, 4);
    ctx.fillRect(gx + 4, groundY + 8, 8, 4);
  }

  ctx.fillStyle = '#4a4a6a';
  ctx.fillRect(0, groundY, width, 2);

  ctx.fillStyle = '#ff6b35';
  ctx.fillRect(100, groundY - 20, 4, 20);
  ctx.fillRect(700, groundY - 20, 4, 20);
}
