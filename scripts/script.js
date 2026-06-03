const archer = document.getElementById("archer");
const tree = document.getElementById("tree"),
  tree_width_default = 100,
  k = 1.2;
let tree_width = 100;
let state = false;
const bowstring_top = document.getElementById("bowstring_top"),
  bowstring_top_el = document.querySelector(".bowstring_top"),
  bowstring_bottom = document.getElementById("bowstring_bottom"),
  bowstring_bottom_el = document.querySelector(".bowstring_bottom");
const arrow = document.querySelector(".arrow");
// оновлення path
function updatePath() {
  tree.setAttribute("d", `M 0 0 C ${tree_width} 120, ${tree_width} 280, 0 400`);
}
function rotateArcher(deg) {
  archer.style.rotate = `${deg}deg`;
}
function updateBowstring(distance, angle) {
  if (distance >= 100) {
    return;
  }
  let progress = Math.min(distance / 100, 1.1);
  progress = Math.pow(progress, 2.5);
  bowstring_top_el.style.rotate = `${distance / 2.05}deg`;
  bowstring_top_el.style.height = `${50 + progress * 20}%`;
  bowstring_top.setAttribute(
    "d",
    `M 0 0 Q 0 ${distance * 2.5} ${distance * 0.35} 200`,
  );
  // M 1 2 Q 0 210 15 200
  bowstring_bottom_el.style.rotate = `${-distance / 2.05}deg`;
  bowstring_bottom_el.style.height = `${50 + progress * 20}%`;
  bowstring_bottom.setAttribute(
    "d",
    `M ${distance * 0.35} 0 Q 0 ${200 - distance * 2.5} 0 200`,
  );
  // M 15 0 Q 0 -10 0 200
}
function updateArrow(distance) {
  if (distance >= 100) {
    return;
  }
  let progress = Math.min(distance / 15.5, 7);
  progress = Math.pow(progress, 2.5);
  arrow.style.left = `-${progress / 1.1}%`;
}
function resetPath() {
  tree.setAttribute(
    "d",
    `M 0 0 C ${tree_width_default} 120, ${tree_width_default} 280, 0 400`,
  );
  bowstring_top.setAttribute("d", `M 0 0 Q 0 0 0 200`);
  bowstring_bottom.setAttribute("d", `M 0 0 Q 0 200 0 201`);
  tree_width = 100;
  archer.style.rotate = "0deg";
  bowstring_bottom_el.style.rotate = `0deg`;
  bowstring_top_el.style.rotate = `0deg`;
  bowstring_bottom_el.style.height = `50%`;
  bowstring_top_el.style.height = `50%`;
  arrow.style.left = `0px`;
}

archer.addEventListener("mousedown", (e) => {
  if (e.button !== 0) return;
  state = !state;
  document.addEventListener("mousemove", (e) => {
    if (!state) return;
    const rect = archer.getBoundingClientRect();
    const mouseX = e.clientX - (rect.left + rect.width / 2);
    const mouseY = e.clientY - (rect.top + rect.height / 2);
    const angle = Math.atan2(mouseX, mouseY) * (180 / Math.PI);
    const angleDegTarget = -((angle + 360) % 360) - 90;
    const distance = Math.hypot(mouseX, mouseY);
    if (distance >= 100) {
    } else {
      tree_width = tree_width_default + k * distance;
    }
    updatePath();
    rotateArcher(angleDegTarget);
    updateBowstring(distance, angleDegTarget);
    updateArrow(distance);
  });
});
document.addEventListener("mouseup", (e) => {
  if (e.button !== 0) return;
  state = false;
  resetPath();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    state = false;
    resetPath();
  }
});
