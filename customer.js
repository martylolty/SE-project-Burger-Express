class customer extends person {
  constructor(posx, posy, speed, group, id) {
    super(posx, posy, speed);
    this.rad = 20;
    this.posx = posx;
    this.posy = posy;
    this.speed = speed;
    this.savedSpeed = speed;
    this.group = group;
    this.destination = createVector(100, 500);
    //carrying variables
    this.carrying = false;
    this.food = null;
    this.savechair = null;
    this.table;
    this.chair;
    this.exist = true;
    this.spot;
    this.ordered = false;
    this.id = id;
    this.seated = false;
    //rating system things for the timer
    this.time = 0;
    this.starttime = 0;
    this.rating = 0;
    this.timerstarted = false;
    this.hasRated = false;
    this.leavepos = createVector(625, 760);
    this.isRating = random(0,100) > 60
  }
  //parent has draw
  // method to put the customer in the correct order when they line up to order food
  lineup(list) {
    //if they haven't ordered yet run code
    if (this.ordered === false) {
      //make an empty list
      let waiting = [];
      //put all the customers that haven't odered yet in that list
      for (let i = 0; i < list.length; i++) {
        if (list[i].ordered === false) {
          waiting.push(list[i]);
        }
      }
      //make your spot in line the index of the waiting list
      this.spot = waiting.indexOf(this);
      //go to your spot
      this.destination.y = 300;
      this.destination.x = 650 - this.spot * 20;
      super.movement();
      //if you're at the front of the line order  food, also checks if you haven't been assigned a table/chair and makes you wait a little
      if (
        dist(this.pos.x, this.pos.y, this.destination.x, this.destination.y) <
          2 &&
        this.spot === 0 &&
        this.table !== undefined &&
        this.chair !== undefined &&
        frameCount % 100 === 0
      ) {
        this.ordered = true;
      }
    }
  }
  //a vector is passed in
  movetochair(chair) {
    // if you have ordered and haven't sat down run code
    if (this.ordered === true && this.seated === false){
      //go to your chair
      this.destination = chair;
    this.savechair = chair;
    super.movement();
    // once at the chair turn this.seated = true, since you'va sat down
    if (dist(this.pos.x, this.pos.y, chair.x, chair.y) < 5) {
      this.seated = true;
    }
  }}
  //list of the food is passed in
  lfmyfood(listf) {
    //if you not carrying a food and you've sat down at your chair run code
    if (this.carrying === false && this.seated === true) {
      //find the food that has your id
      for (let i = 0; i < listf.length; i++) {
        if (listf[i].id === this.id) {
          //set that food to this.food
          this.food = listf[i];
          //once the food is read go to it
          if (this.food.ready === true) {
            this.destination = this.food.pos;
            super.movement();
          }
          //break is here in case the customer's food hasn't been created yet.
          break;
        }
      }
    }
  }
  // method to pick p food
  pickfood() {
    //if your food exists run code
    if (this.food !== null && this.carrying === false && this.food.ready === true) {
      //if your at your food, set carrying to be  true and pay the store a little bit
      if (dist(this.pos.x, this.pos.y, this.food.pos.x, this.food.pos.y) < 10) {
        this.carrying = true;
        getMoney();
      }
    }
  }
  carryfood() {
    if (this.carrying === true && this.food.eat === false) {
      this.food.pos.x = this.pos.x;
      this.food.pos.y = this.pos.y - 25;
    }
  }
  moveback() {
    if (
      this.seated === true &&
      this.carrying === true &&
      this.food !== null &&
      this.food.eat === false
    ) {
      this.destination = this.savechair;
      super.movement();
    }
  }
  patience() {
    if (this.seated === true && this.timerstarted === false) {
      this.starttime = millis();
      this.timerstarted = true;
    }
    if (this.timerstarted === true && this.carrying === true) {
      this.time = (millis() - this.starttime) / 1000;
    }

    let patienceRating;
    if (this.carrying === true && this.hasRated === false) {
      if (this.time < 10) {
        patienceRating = 5;
      } else if (this.time < 20) {
        patienceRating = 4;
      } else if (this.time < 30) {
        patienceRating = 3;
      } else if (this.time < 40) {
        patienceRating = 2;
      } else {
        patienceRating = 1;
      }
      let qualityRating = map(this.food.foodQuality, 0, 100, 1, 5);
      this.rating = round((patienceRating + qualityRating) / 2);
      this.hasRated = true;
    }
  }
  reposfood() {
    if (this.savechair !== null && this.food !== null) {
      if (this.food.eat === true) {
        if (this.chair === 1) {
          this.food.pos.y = this.pos.y + 25;
        }
        if (this.chair === 2) {
          this.food.pos.y = this.pos.y - 10;
          this.food.pos.x = this.pos.x - 30;
        }
        if (this.chair === 3) {
          this.food.pos.y = this.pos.y - 40;
        }
        if (this.chair === 4) {
          this.food.pos.y = this.pos.y + 10;
          this.food.pos.x = this.pos.x + 30;
        }
      }
    }
  }
  eatfood() {
    if (
      this.carrying === true &&
      this.food !== null &&
      dist(this.pos.x, this.pos.y, this.savechair.x, this.savechair.y) < 5 &&
      this.seated === true
    ) {
      this.food.eat = true;
    }
  }
 
  finishedeating(listc,listf) {
    if (this.food !== null) {
      if (this.food.fulleaten === true) {
        this.destination = this.leavepos;
        super.movement();
        if (
          dist(this.pos.x, this.pos.y, this.destination.x, this.destination.y) <
          5
        ) {
          listc.splice(listc.indexOf(this), 1);
        }
        if (this.isRating === true && this.hasRated === true){
          ratingList.push(this.rating)
          review(this.rating)
          this.isRating = false}
      }
    }
  }
    checktables(numtable, listc, listf) {
    if (this.table === undefined || this.savechair === null) {
      return;
    }
    if (this.table > numtable && this.id !== undefined) {
      for (let i = listf.length - 1; i >= 0; i--) {
        if (listf[i] === undefined || this.id === listf[i].id) {
          listf.splice(i, 1);
        }
      }
      for (let i = 0; i < employeeList.length; i++) {
        if (
          employeeList[i].order !== null &&
          employeeList[i].order.id === this.id
        ) {
          employeeList[i].clearOrder();
        }
      }
      listc.splice(listc.indexOf(this), 1);
    }
  }

  checkchairs(numchairs, listc, listf) {
    if (this.table === undefined || this.savechair === null) {
      return;
    }
    if (this.chair > numchairs && this.id !== undefined) {
      for (let i = listf.length - 1; i >= 0; i--) {
        if (listf[i] === undefined || this.id === listf[i].id) {
          listf.splice(i, 1);
        }
      }
      for (let i = 0; i < employeeList.length; i++) {
        if (
          employeeList[i].order !== null &&
          employeeList[i].order.id === this.id
        ) {
          employeeList[i].clearOrder();
        }
      }
      listc.splice(listc.indexOf(this), 1);
    }
  }
  freeze() {
    this.speed = 0;
  }

  unfreeze() {
    this.speed = this.savedSpeed;
  }
}
