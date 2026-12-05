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
  // Displays food that looks like a burger. When a customer is eating it, it slowly fades to be transparent until its gone to simulate eating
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
      fill(171, 122, 73, this.alpha);
      rect(this.pos.x - 10, this.pos.y , 20, 5);
      fill(200, 0, 0, this.alpha)
      rect(this.pos.x - 10, this.pos.y + 5, 20, 2.5)
      fill(255, 255, 0, this.alpha)
      rect(this.pos.x - 10, this.pos.y + 7.5, 20, 2.5)
      fill(69,1,1, this.alpha)
      rect(this.pos.x - 10, this.pos.y + 10, 20, 2.5)
      fill(0, 128, 0, this.alpha)
      rect(this.pos.x - 10, this.pos.y + 12.5, 20, 2.5)
      fill(171, 122, 73, this.alpha);
      rect(this.pos.x - 10, this.pos.y + 15, 20, 5);
    }
    pop();
  }
  //eating function, it is to be noted that customers change this.eat into true
  eating() {
    //if this.eat === true start eating
    if (this.eat === true) {
      //slowly turn the food transparent
      this.alpha = lerp(this.alpha, 0, 0.01);
    }
    //once it is transparent enough set fulleaten to true - this makes it so you stop displaying.
    if (this.alpha < 10) {
      this.fulleaten = true;
    }
  }
  // Freezes or unfreezes eating animation to ensure the simulation is fully paused while customer is eating
  freeze(){
    if(this.eat){
      this.pause = true
      this.alpha = lerp(this.alpha, 0.01, 0);
      this.tracker++
    }
  }

  unfreeze(){
    if(this.tracker > 0){
      this.eat = true
      this.pause = false
    }
  }
}
