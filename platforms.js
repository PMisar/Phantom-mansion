// // platform.js
class Platform {
  constructor(gameScreen, left, top, width, height, type = "solid") {
    Object.assign(this, { left, top, width, height, type });
    this.baseLeft = left;
    this.range = 0;      // how far a moving platform travels
    this.time = 0;
    this.dx = 0;         // movement this frame (carries the player)
    this.solid = true;
    this.crumbleTimer = 0;
    this.respawnTimer = 0;
    this.element = document.createElement("div");
    this.element.className = `platform ${type}`;
    Object.assign(this.element.style, {
      position: "absolute", width: `${width}px`, height: `${height}px`,
      left: `${left}px`, top: `${top}px`,
    });
    if (type === "moving") this.element.style.boxShadow = "0 0 12px 3px #7df";
    if (type === "crumble") this.element.style.outline = "3px dashed #f55";
    gameScreen.appendChild(this.element);
  }

  update(dt) {
    if (this.type === "moving") {
      this.time += dt;
      const next = this.baseLeft + Math.sin(this.time * 1.4) * this.range;
      this.dx = next - this.left;
      this.left = next;
      this.element.style.left = `${next}px`;
    }
    if (this.crumbleTimer > 0) {
      this.crumbleTimer -= dt;
      if (this.crumbleTimer <= 0) {
        this.solid = false;
        this.respawnTimer = 2;
        this.element.style.opacity = 0;
      }
    } else if (!this.solid) {
      this.respawnTimer -= dt;
      if (this.respawnTimer <= 0) {
        this.solid = true;
        this.element.style.opacity = 1;
      }
    }
  }

  step() {
    if (this.type === "crumble" && this.solid && this.crumbleTimer <= 0) {
      this.crumbleTimer = 0.6;
      this.element.style.opacity = 0.5;
    }
  }
}
