class person {
  constructor(posx, posy, speed) {
    this.pos = createVector(posx, posy);
    this.destination = createVector(400, 400); //placeholder value
    this.rad = 20;
    this.speed = speed;
    this.exist = false;
    this.color = color(255)
  }
  //draw a circle
  draw() {
    if (this.exist)
    {fill(this.color)
    circle(this.pos.x, this.pos.y, this.rad);}
  }
  //change this.pos.x and y until it matchs this.destination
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
