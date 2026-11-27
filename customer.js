class customer extends person {
  constructor(posx, posy, speed, group, id) {
    //things i want to add patience, might order mode if the food comes out fast, 
    super(posx, posy, speed);
    this.rad = 20;
    this.posx = posx;
    this.posy = posy;
    this.speed = speed;
    this.group = group;
    this.destination = createVector(100, 500);
    //carrying variables
    this.carrying = false;
    this.food = null;
    this.myfood = 0;
    this.savechair;

    this.chairpos = createVector(500, 500); //temp value since idk how the chair work yet
    this.spot;
    this.ordered = false;
    this.id = id;
    this.seated = false; 
  }
  //parent has draw

  lineup(list) {
    if (this.ordered === false) {
      this.spot = list.indexOf(this);
      this.destination.y = 300;
      this.destination.x =650 - this.spot*30
      super.movement();
    }
    if (
      dist(this.pos.x, this.pos.y, this.destination.x, this.destination.y) < 2 && this.ordered === false
    ) {
      this.ordered = true;
      createfood(this) // creates food when a customer hits the front line, prob only temp
    }
  }

  order() {}

  movetochair(chair) {
    if (this.ordered === true && this.seated === false) { //this line breaks it,
      this.destination = chair;
      this.savechair = chair
      print(this.savechair.x + " " + this.savechair.y)
      super.movement();
      if(dist(this.pos.x,this.pos.y,chair.x,chair.y) < 5){
        this.seated = true
      }
    }
  }
  lfmyfood(listf) {
    if (this.carrying === false && this.seated === true) {
      for (let i = 0; i < listf.length; i++) {
        if (listf[i].id === this.id) {
          this.food = listf[i];
          this.destination = this.food.pos;
          super.movement();
        }
      }
    }
  }
  pickfood() {
    if (this.food !== null) {
      if (dist(this.pos.x, this.pos.y, this.food.pos.x, this.food.pos.y) < 5) {
        this.carrying = true;
      }
    }
  }
  carryfood() {
    if (this.carrying === true) {
      this.food.pos.x = this.pos.x;
      this.food.pos.y = this.pos.y - 25;
    }
  }
  moveback(){
    if  (this.seated === true &&dist(this.pos.x,this.pos.y,this.savechair.x,this.savechair.y) && this.carrying===  true){
      this.destination = this.savechair
      super.movement()
    }
  }

  eatfood() {}

  leavestore() {}
}
