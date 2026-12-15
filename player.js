// // player.js 
const PHYSICS = {
  gravity: 1800,   // px/s²
  jump: 810,       // px/s, about 180px high
  speed: 260,      // px/s
  maxFall: 900,
  coyote: 0.1,     // grace time to jump after leaving a ledge
  buffer: 0.12,    // a jump pressed just before landing still counts
};

class Player {
  constructor(gameScreen, left, top, width, height, imgSrc) {
    Object.assign(this, { left, top, width, height });
    this.element = document.createElement("img");
    this.element.src = imgSrc;
    this.src = imgSrc;
    this.facing = "right";
    Object.assign(this.element.style, {
      position: "absolute", width: `${width}px`, height: `${height}px`, zIndex: 2,
    });
    gameScreen.appendChild(this.element);
    this.spawn(left, top);
  }

  spawn(left, top) {
    this.left = left;
    this.top = top;
    this.velocityY = 0;
    this.ground = null;
    this.coyoteTimer = 0;
    this.bufferTimer = 0;
    this.updatePosition();
  }

  pressJump() {
    this.bufferTimer = PHYSICS.buffer;
  }

  releaseJump() {
    // letting go early gives a shorter hop
    if (this.velocityY < -300) this.velocityY = -300;
  }

  update(dt, direction, platforms, floor, screenWidth) {
    if (this.ground) this.left += this.ground.dx || 0;
    this.left += direction * PHYSICS.speed * dt;
    this.left = Math.max(0, Math.min(screenWidth - this.width, this.left));
    if (direction) this.facing = direction < 0 ? "left" : "right";

    this.coyoteTimer = this.ground ? PHYSICS.coyote : this.coyoteTimer - dt;
    this.bufferTimer -= dt;
    if (this.bufferTimer > 0 && this.coyoteTimer > 0) {
      this.velocityY = -PHYSICS.jump;
      this.bufferTimer = 0;
      this.coyoteTimer = 0;
    }

    this.velocityY = Math.min(this.velocityY + PHYSICS.gravity * dt, PHYSICS.maxFall);
    const previousBottom = this.top + this.height;
    this.top += this.velocityY * dt;
    this.ground = null;

    // One-way platforms: jump up through them, land only from above
    if (this.velocityY >= 0) {
      const bottom = this.top + this.height;
      const platform = platforms.find((p) =>
        p.solid &&
        this.left + this.width - 12 > p.left &&
        this.left + 12 < p.left + p.width &&
        previousBottom <= p.top + 0.5 && bottom >= p.top);
      if (platform) this.land(platform);
      else if (floor !== null && bottom >= floor) this.land({ top: floor });
    }
    this.updatePosition();
  }

  land(platform) {
    this.top = platform.top - this.height;
    this.velocityY = 0;
    this.ground = platform;
    if (platform.step) platform.step();
  }

  updatePosition() {
    const src = `./images/player-${this.facing}${this.ground ? "" : "-jump"}.png`;
    if (src !== this.src) this.element.src = this.src = src;
    this.element.style.left = `${this.left}px`;
    this.element.style.top = `${this.top}px`;
  }

  // Pure check with a slightly forgiving hitbox; it never moves the player
  isCollidingWith(o) {
    return this.left + 10 < o.left + o.width && this.left + this.width - 10 > o.left &&
      this.top + 10 < o.top + o.height && this.top + this.height - 5 > o.top;
  }
}