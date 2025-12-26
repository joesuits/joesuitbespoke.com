// ================= HERO SLIDER =================
const hero = document.querySelector(".hero");

if (hero) {
  const images = [
    "https://i.pinimg.com/736x/b9/a4/43/b9a4435887987c89f61fb96964db89e3.jpg",
    "https://i.pinimg.com/1200x/ec/7b/98/ec7b98e815a47ee0722737bd4181e597.jpg",
    "https://i.pinimg.com/736x/b1/ed/42/b1ed42d57caf314e014fbde004dea6fb.jpg",
    "https://i.pinimg.com/736x/60/66/8a/60668ab1f291ce0b9878af50ef3cbeae.jpg",
    "https://i.pinimg.com/736x/62/16/a5/6216a5269fd61c5fe547e20f795acbee.jpg"
  ];

  let current = Math.floor(Math.random() * images.length);
  hero.style.backgroundImage = `url(${images[current]})`;

  setInterval(() => {
    let next;
    do {
      next = Math.floor(Math.random() * images.length);
    } while (next === current);

    current = next;
    hero.style.backgroundImage = `url(${images[current]})`;
  }, 5000);
}
