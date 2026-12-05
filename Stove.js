"use strict"
class stove extends furniture{
  // The stoves of the restaurant that are used to make food
  constructor(l, sn){
    super(l)
    this.stoveNumber = sn
  }
// if the objects exists, displays the stove and allows usage for workers
  display(){
    if(this.stoveNumber < params.stoves){
      this.exist = true
    }else{
      this.exist = false
    }
    if(this.exist){
      fill("grey")
    square(this.location.x, this.location.y, 60)
    fill(0)
    circle(this.location.x + 15, this.location.y + 17.5, 5)
    circle(this.location.x + 45, this.location.y + 17.5, 5)
    circle(this.location.x + 45, this.location.y + 45, 5)
    circle(this.location.x + 15, this.location.y + 45, 5)
    noFill()
    strokeWeight(5)
    circle(this.location.x + 15, this.location.y + 17.5, 20)
    circle(this.location.x + 45, this.location.y + 17.5, 20)
    circle(this.location.x + 45, this.location.y + 45, 20)
    circle(this.location.x + 15, this.location.y + 45, 20)
    strokeWeight(1)
    }
    
  }

  
  
}
