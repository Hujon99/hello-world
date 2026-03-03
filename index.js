#!/usr/bin/env node

// ANSI color codes
const c = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  white: '\x1b[37m',
  bgBlue: '\x1b[44m',
  bgMagenta: '\x1b[45m',
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const clearLine = () => process.stdout.write('\r\x1b[K');

// ── Spinner animation ────────────────────────────────────────────────────────
async function spinner(text, duration = 2000) {
  const frames = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
  const colors = [c.cyan, c.magenta, c.yellow, c.green, c.blue, c.red];
  const end = Date.now() + duration;
  let i = 0;
  while (Date.now() < end) {
    const col = colors[i % colors.length];
    process.stdout.write(`\r${col}${frames[i % frames.length]}${c.reset} ${text}`);
    await sleep(80);
    i++;
  }
  clearLine();
}

// ── Typewriter ───────────────────────────────────────────────────────────────
async function typewrite(text, color = c.white, delay = 45) {
  for (const char of text) {
    process.stdout.write(`${color}${char}${c.reset}`);
    await sleep(delay);
  }
  process.stdout.write('\n');
}

// ── Progress bar ─────────────────────────────────────────────────────────────
async function progressBar(label, steps = 30, stepMs = 60) {
  const width = 30;
  for (let i = 0; i <= steps; i++) {
    const filled = Math.round((i / steps) * width);
    const bar = '█'.repeat(filled) + '░'.repeat(width - filled);
    const pct = String(Math.round((i / steps) * 100)).padStart(3);
    const col = i < steps * 0.4 ? c.red : i < steps * 0.75 ? c.yellow : c.green;
    process.stdout.write(`\r${c.bold}${label}${c.reset} [${col}${bar}${c.reset}] ${pct}%`);
    await sleep(stepMs);
  }
  process.stdout.write('\n');
}

// ── Rainbow text ─────────────────────────────────────────────────────────────
function rainbow(text) {
  const cols = [c.red, c.yellow, c.green, c.cyan, c.blue, c.magenta];
  return text.split('').map((ch, i) => `${cols[i % cols.length]}${ch}`).join('') + c.reset;
}

// ── Bounce animation ──────────────────────────────────────────────────────────
async function bounce(text, times = 3) {
  const width = 40;
  for (let t = 0; t < times; t++) {
    for (let x = 0; x < width - text.length; x++) {
      process.stdout.write(`\r${' '.repeat(x)}${c.cyan}${c.bold}${text}${c.reset}`);
      await sleep(18);
    }
    for (let x = width - text.length; x >= 0; x--) {
      process.stdout.write(`\r${' '.repeat(x)}${c.magenta}${c.bold}${text}${c.reset}`);
      await sleep(18);
    }
  }
  clearLine();
}

// ── Fireworks ─────────────────────────────────────────────────────────────────
async function fireworks() {
  const bursts = ['✦', '✧', '✨', '⭐', '💥', '🎇', '🎆', '🌟'];
  for (let i = 0; i < 5; i++) {
    const line = Array.from({ length: 6 }, () => {
      const b = bursts[Math.floor(Math.random() * bursts.length)];
      const spaces = ' '.repeat(Math.floor(Math.random() * 10) + 1);
      return spaces + b;
    }).join('');
    console.log(line);
    await sleep(200);
  }
}

// ── Main ──────────────────────────────────────────────────────────────────────
(async () => {
  console.clear();
  console.log('\n');

  // Boot sequence
  await spinner('Booting awesomeness...', 1500);
  await progressBar('Loading fun', 25, 50);
  console.log();

  // Big banner
  const banner = [
    '██╗  ██╗███████╗██╗     ██╗      ██████╗ ',
    '██║  ██║██╔════╝██║     ██║     ██╔═══██╗',
    '███████║█████╗  ██║     ██║     ██║   ██║',
    '██╔══██║██╔══╝  ██║     ██║     ██║   ██║',
    '██║  ██║███████╗███████╗███████╗╚██████╔╝',
    '╚═╝  ╚═╝╚══════╝╚══════╝╚══════╝ ╚═════╝ ',
  ];

  const bannerColors = [c.red, c.yellow, c.green, c.cyan, c.blue, c.magenta];
  for (let i = 0; i < banner.length; i++) {
    console.log(`${bannerColors[i]}${c.bold}${banner[i]}${c.reset}`);
    await sleep(80);
  }

  console.log();
  console.log(`  ${c.bold}${c.white}W O R L D${c.reset}`);
  console.log();
  await sleep(400);

  // Typewriter messages
  await typewrite('  > Greetings, fellow human!', c.green, 40);
  await typewrite('  > Claude Code just built something glorious.', c.cyan, 30);
  await typewrite('  > Brace yourself...', c.yellow, 50);
  console.log();

  // Bouncing text
  await bounce('>>> Hello World! <<<', 2);
  console.log();

  // Rainbow
  console.log('  ' + rainbow('  ★  Y O U   A R E   A W E S O M E  ★  '));
  console.log();
  await sleep(300);

  // Fireworks
  await fireworks();

  // Sign off
  console.log();
  await progressBar('Wrapping up', 20, 40);
  console.log();
  console.log(`  ${c.bold}${c.bgMagenta} Made with Claude Code ${c.reset}  ${c.cyan}https://claude.ai${c.reset}`);
  console.log();
})();
