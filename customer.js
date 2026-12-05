"use strict";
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

    //customers have a 40% chance of leaving a review 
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
  // method to pick up food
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
  //method to carry food
  carryfood() {
    //checks if you are carrying a food and if that hasnt been eaten
    if (this.carrying === true && this.food.eat === false) {
      //make your food follew you
      this.food.pos.x = this.pos.x;
      this.food.pos.y = this.pos.y - 25;
    }
  }
  //method to make customers move make to their chair
  moveback() {
    //if they have sat down, and are carrying, and customers have a food, and if that food cannot be eaten , run code
    if (
      this.seated === true &&
      this.carrying === true &&
      this.food !== null &&
      this.food.eat === false
    ) {
      //move back to your chair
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

      //qualiy of food affects rating
      let qualityRating = map(this.food.foodQuality, 0, 100, 1, 5);

      //higher prices affect rating
      let priceRating = map(params.priceFood, 1, 30, 5, 1);
      
      this.rating = round((patienceRating + qualityRating + priceRating) / 3);
      this.hasRated = true;
    }
  }
  //method to move food on the table
  reposfood() {
    //if you have a chair and food run code
    if (this.savechair !== null && this.food !== null) {
      //if that food can be eaten run code
      if (this.food.eat === true) {
        //checks what chair the customer has and shiftts the food a little to go on the table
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
  //method to start eating the food
  eatfood() {
    //if you are carrying food, and if the food exists, and you are at your chair, and if you have sat down before, run code
    if (
      this.carrying === true &&
      this.food !== null &&
      dist(this.pos.x, this.pos.y, this.savechair.x, this.savechair.y) < 5 &&
      this.seated === true
    ) {
      //communitcate to the food that you have begun eating
      this.food.eat = true;
    }
  }
 //method to leave the restaurant after customer is done eating
  finishedeating(listc,listf) {
    //checks if the customer actually has a food that exist
    if (this.food !== null) {
      //checks if the food is fully eaten
      if (this.food.fulleaten === true) {
        //move to the exit
        this.destination = this.leavepos;
        super.movement();
        if (
          dist(this.pos.x, this.pos.y, this.destination.x, this.destination.y) <
          5
        ) { 
          //rate the food
          if (this.isRating === true && this.hasRated === true){
          ratingList.push(this.rating)
          review(this.rating)
          this.isRating = false}
          // Remove the customer's food and make sure it can actually be removed
          let foodIndex = listf.indexOf(this.food)
          if (foodIndex !== -1)
          {
            listf.splice(foodIndex,1);}

          //Remove the customer and make sure they can actually be removed
          let customerIndex = listc.indexOf(this)
          if (customerIndex !== -1){
          listc.splice(customerIndex, 1);}
        }
        
      
      }
    }
  }
  //method to erase customer from the list if you remove tables, inputs one int and 2 lists
    checktables(numtable, listc, listf) {
      //checks if the customer actually has a table 
    if (this.table === undefined) {
      //if they don't they this code shouldn't apply to them
      return;
    }
      //checks if customer's assigned table is higher than what is accpted for now, also checks if the customer has a working id
    if (this.table > numtable && this.id !== undefined) {
      //loop through the food backwards, it is done backwards to prevent listf[i] === undefined since we are removing things form listf
      for (let i = listf.length - 1; i >= 0; i--) {
        //find the food that shares its id with customer or if the thing that is that the index is undefined
        if (listf[i] === undefined || this.id === listf[i].id) {
          //splice it for the list
          listf.splice(i, 1);
        }
      }
      //loop through employees
      for (let i = 0; i < employeeList.length; i++) {
        //checks if the employye has an order and if that order is this customers order
        if (
          employeeList[i].order !== null &&
          employeeList[i].order.id === this.id
        ) {
          //commenteed in employee class 
          employeeList[i].clearOrder();
        }
      }
      //safety check and remove this cutsomer from the list
       let customerIndex = listc.indexOf(this)
       if (customerIndex !== -1){
      listc.splice(customerIndex, 1);}
    }
  }
//same thing as check tables but for chairs- input 1 int and 2 list
  checkchairs(numchairs, listc, listf) {
    //its the same function, idk why im commenting
    if (this.table === undefined || this.chair === undefined) {
      return;
    }
    //only diiference is that it checks if your chair is greater than params.chairs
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
      //safety check and remove customer
       let customerIndex = listc.indexOf(this)
       if (customerIndex !== -1){
      listc.splice(customerIndex, 1);}
    }
  }
  //set spped to 0
  freeze() {
    this.speed = 0;
  }
//return speed back to normal
  unfreeze() {
    this.speed = this.savedSpeed;
  }
}
