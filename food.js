class food1 {
  constructor(posx,posy,id) {
    this.pos = createVector(posx, posy,id);
    this.id = id
  }
  draw(){
    circle(this.pos.x,this.pos.y,20)
  }
}
