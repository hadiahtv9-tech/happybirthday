/**
 * ✨ EDIT THIS FILE to customize the birthday greeting! ✨
 *
 * This is the ONLY file you need to modify.
 * No need to touch HTML, CSS, or any other JavaScript files.
 *
 * AVAILABLE SECTION TYPES:
 *   "greeting"      → Opening greeting with recipient's name
 *   "announcement"  → Birthday announcement text
 *   "chatbox"       → Chat message with typing animation
 *   "ideas"         → Sequential text reveals, one by one
 *   "quote"         → Styled quote card with optional author
 *   "countdown"     → Animated 3-2-1 countdown
 *   "stars"         → Twinkling stars background
 *   "fireworks"     → Colorful firework sparks burst
 *   "balloons"      → Floating balloon animation
 *   "profile"       → Profile photo with birthday wish
 *   "confetti"      → Confetti burst animation
 *   "closing"       → Closing message with replay button
 *
 * HOW TO USE:
 *   REMOVE a section  → Delete its object from the sections array
 *   DUPLICATE          → Copy-paste any section object
 *   REORDER            → Move the section object up/down in the array
 *   EDIT TEXT          → Change the string values
 */

const CONFIG = {
  // ── Recipient Info ────────────────────────────────────────────
  name: "Rijal",
  photo: "./img/rijal.jpeg",       // Place your photo in the img/ folder
  music: "./music/hbd.mpeg",      // Place your music in the music/ folder

  // ── Theme Colors ──────────────────────────────────────────────
  // A toggle button lets the viewer switch between dark & light mode.
  colors: {
    primary: "#f472b6",           // Main accent color (rose pink)
    accent: "#60a5fa",            // Secondary accent color (sky blue)
    dark: {
      background: "#0f172a",      // Slate 900
      text: "#f1f5f9",            // Slate 100
    },
    light: {
      background: "#fafaf9",      // Stone 50
      text: "#1e293b",            // Slate 800
    },
  },

  // ── Default Color Mode ────────────────────────────────────────
  // Options: "dark" or "light"
  defaultMode: "dark",

  // ── Sections ──────────────────────────────────────────────────
  // Add, remove, duplicate, or reorder as you wish!
  sections: [
    {
      type: "greeting",
      title: "Yo",
      subtitle: "Selamat ulang tahun, bro! Semoga tahun ini makin solid, makin semangat, dan makin banyak hal keren yang bisa diraih.",
    },
    {
      type: "countdown",
      from: 3,                    // Countdown from this number
      goText: "🎉",              // Text shown after countdown ends
    },
    {
      type: "announcement",
      text: "Hari ini kamu resmi jadi orang yang lebih tua, tapi tetap keren dan nggak kalah semangat!",
    },
    {
      type: "chatbox",
      message:
        "Happy birthday, bro! Semoga kamu tetap sehat, fokus, dan penuh semangat buat ngeraih semua target. Jangan lupa enjoy the process dan tetap jadi versi terbaik dari diri sendiri.",
      buttonText: "Kirim",
    },
    {
      type: "ideas",
      lines: [
        "Aku cuma mau bilang,",
        "tahun ini jangan terlalu keras sama diri sendiri.",
        "Jalan pelan-pelan saja,",
        "tapi tetap konsisten.",
        "Karena kamu pasti bisa <span>:) </span>",
      ],
      bigLetters: "GO",
    },
    {
      type: "quote",
      text: "Success is the sum of small efforts, repeated day in and day out.",
      author: "Robert Collier",
    },
    {
      type: "stars",
      count: 40,
    },
    {
      type: "balloons",
      count: 25,
    },
    {
      type: "profile",
      wishTitle: "Happy Birthday, Bro!",
      wishText: "Semoga di usia baru ini kamu makin tenang, makin percaya diri, dan makin siap buat nyerang semua tantangan dengan kepala dingin.",
      photos: [
        "./img/rijal1.jpeg",
        "./img/rijal2.jpeg",
        "./img/rijal3.jpeg",
      ],
    },
    {
      type: "fireworks",
      count: 24,
    },
    {
      type: "confetti",
      count: 9,
    },
    {
      type: "closing",
      text: "Kalau kamu suka, nanti kita bisa bikin yang lebih seru lagi buat momen lain.",
      replayText: "Kalau mau lihat lagi, klik tombol di bawah ya.",
    },
  ],
};
