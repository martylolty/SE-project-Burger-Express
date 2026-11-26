class person {
  constructor(posx, posy, speed) {
    this.pos = createVector(posx, posy);
    this.destination = createVector(400, 400);
    this.rad = 20;
    this.speed = speed;
  }
  draw() {
    circle(this.pos.x, this.pos.y, this.rad);
  }
  movement() {
    if (this.pos.x > this.destination.x) {
      this.pos.x = this.pos.x - this.speed;
    }
    if (this.pos.y > this.destination.y) {
      this.pos.y = this.pos.y - this.speed;
    }
    if (this.pos.x < this.destination.x) {
      this.pos.x = this.pos.x + this.speed;
    }
    if (this.pos.y < this.destination.y) {
      this.pos.y = this.pos.y + this.speed;
    }
  }
}
