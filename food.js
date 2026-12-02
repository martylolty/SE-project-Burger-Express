class food1 {
  constructor(posx, posy, id) {
    this.pos = createVector(posx, posy, id);
    this.id = id;
    this.eat = false;
    this.ready = false;
    this.fulleaten = false;
    this.alpha = 300;
    this.foodQuality = 100;
  }
  draw() {
    push();
    if (this.eat) {
      noStroke();
    } else {
      stroke(0);
    }
    if (this.pos.x <= 720) {
      this.ready = true;
    }
    if (this.fulleaten === false) {
      fill(0, 128, 0, this.alpha);
      circle(this.pos.x, this.pos.y, 20);
    }
    pop();
  }
  eating() {
    if (this.eat === true) {
      this.alpha = lerp(this.alpha, 0, 0.01);
    }
    if (this.alpha < 10) {
      this.fulleaten = true;
    }
  }
}
