"use strict";
class Employee extends person {
  constructor(posx, posy, empNumber) {
    super(posx, posy);
    //positioning and apperance variables
    this.pos = createVector(posx, posy);
    this.radius = 10;
    this.color = color(0, 0, 255);
    this.wanderTarget = this.pickKitchenSpot();

    //cooking variables
    this.cookLength = 0;
    this.stove = null;
    this.ingredientTable = null;
    this.cookSpeed = 0.1
    this.food = null;
    this.cooking = false
    this.ingredientsCollected = false;

    //time and state variables
    this.state = "wandering";
    this.time = millis();
    this.pauseTimer = 0;
    this.pause = false;

    //customer variables
    this.employeeNumber = empNumber;
    this.orderX = 687.5;
    this.orderY = 230 + (empNumber - 1) * 30;
    this.order = null;
  }
  //method to pick a random spot in the kitchen for the employee to wander to
  pickKitchenSpot() {
    //make a random spot in the kitchen
    let spot = createVector(random(715, 875), random(140, 760));
    //if the spot isn't somewhere the employee can move to, pick another one
    while (!this.canMoveTo(spot.x, spot.y)) {
      spot = createVector(random(715, 875), random(140, 760));
    }
    return spot;
  }
  //method to check if the employee can move to a certain location
  canMoveTo(x, y) {
   
      //loop through all the stoves
      for (let stove of stoveList) {
        //checks if the location overlaps with any stove
        if (
          x > stove.location.x - 10 &&
          x < stove.location.x + 70 &&
          y > stove.location.y - 10 &&
          y < stove.location.y + 70
        ) {
          return false;
        }
      }
      return true;
    }
  

  //method to move the employee while avoiding stoves
  moveSafely(direction) {
    if (!this.pause) {
      //calculate where the employee would move to
      let tryX = this.pos.x + direction.x;
      let tryY = this.pos.y + direction.y;

      //if the employee can move to that location, move normally
      if (this.canMoveTo(tryX, tryY)) {
        this.pos.add(direction);
      //if not, check if they can move horizontally
      } else if (this.canMoveTo(tryX, this.pos.y)) {
        this.pos.x = tryX;
      //if not, check if they can move vertically
      } else if (this.canMoveTo(this.pos.x, tryY)) {
        this.pos.y = tryY;
      }
    }
  }
  //method to make the employee wander around the kitchen and look for orders
  wander() {
    if (!this.pause) {
      //if the employee doesn't have an order, look for one
      if (this.order === null) {
        this.findOrder();
      }
      //if the employee has an order, find an ingredient table
      if (this.order !== null) {
        this.ingredientTable = this.findClosestIngredientTable();
        //if there is an available ingredient table, go get ingredients
        if (this.ingredientTable != null) {
          this.ingredientTable.taken = true;
          this.state = "Pick Ingredients";
          return;
        }
      }

      //if the employee has a pause timer, decrease it
      if (this.pauseTimer > 0) {
        this.pauseTimer -= 1;
        //once the timer is done, pick a new spot to wander to
        if (this.pauseTimer === 0) {
          this.wanderTarget = this.pickKitchenSpot();
        }
        return;
      }

      //calculate the distance between the employee and their wandering target
      let distance = dist(
        this.pos.x,
        this.pos.y,
        this.wanderTarget.x,
        this.wanderTarget.y
      );
      //if they aren't at their target, move towards it
      if (distance > 5) {
        let direction = p5.Vector.sub(this.wanderTarget, this.pos);
        direction.normalize();
        direction.mult(params.workerSpeed);
        this.moveSafely(direction);
      //if they have reached their target, start a pause timer
      } else {
        this.pauseTimer = floor(random(120, 180));
      }
    }
  }
  //method to find an available customer order
  findOrder() {
    if (!this.pause) {
      //loop through all the customers
      for (let customer of customers) {
        //if the customer has ordered and hasn't been assigned an employee, take their order
        if (customer.ordered && !customer.assigned) {
          this.order = customer;
          customer.assigned = true;
          break;
        }
      }
    }
  }

  //method to find the closest available stove
  findClosestStove() {
    if (!this.pause) {
      let shortestDistance = 1000000;
      let closest = null;
      //loop through all the stoves
      for (let stove of stoveList) {
        //checks if the stove exists and isn't already being used
        if (stove.exist && !stove.taken) {
          //calculate the distance between the employee and the stove
          let d = dist(
            this.pos.x,
            this.pos.y,
            stove.location.x,
            stove.location.y
          );
          //if this stove is closer than the previous one, save it
          if (d < shortestDistance) {
            shortestDistance = d;
            closest = stove;
          }
        }
      }
      return closest;
    }
  }

  //method to update the employee and run the correct action based on their state
  update() {
    if (!this.pause) {
      //checks if the employee should currently exist based on the employee slider
      if (this.employeeNumber <= params.employees) {
        //if the employee wasn't previously active, reset their position and timer
        if (!this.exist) {
          this.pos = this.pickKitchenSpot();
          this.wanderTarget = this.pickKitchenSpot();
          this.time = millis();
        }
        this.exist = true;
      } else {
        //if the employee number is higher than the slider, remove them
        this.exist = false;
        this.ingredientsCollected = false;

        //if the employee was using a stove, make it available again
        if (this.stove != null) {
          this.stove.taken = false;
          this.stove = null;
          this.cookLength = 0;
          this.state = "wandering";
        }
        //if the employee had an order, make it available for another employee
        if (this.order !== null) {
          this.order.assigned = false;
          this.order = null;
        }
        //if the employee had an ingredient table, make it available again
        if (this.ingredientTable != null) {
          this.ingredientTable.taken = false;
          this.ingredientTable = null;
        }
        return;
      }

      //check what state the employee is currently in and run the correct method
      if (this.state === "wandering") {
        this.wander();
      }
      if (this.state === "Pick Ingredients") {
        this.getFood(this.ingredientTable);
      }
      if (this.state === "travelling") {
        this.moveToStove(this.stove);
      }
      
      if (this.state === "complete") {
        this.completeOrder();
      }
  }
  //if the employee is cooking and exists, make their food
  if (this.state === "cooking" && this.exist) {
        this.makeFood();
      }}
  //method to find the closest available ingredient table
  findClosestIngredientTable() {
    if (!this.pause) {
      let shortestDistance = 1000000;
      let closest = null;
      //loop through all the ingredient tables
      for (let ingredientTable of ingredientList) {
        //checks if the ingredient table exists and isn't already being used
        if (ingredientTable.exist && !ingredientTable.taken) {
          //calculate the distance between the employee and the ingredient table
          let d = dist(
            this.pos.x,
            this.pos.y,
            ingredientTable.location.x,
            ingredientTable.location.y
          );
          //if this table is closer than the previous one, save it
          if (d < shortestDistance) {
            shortestDistance = d;
            closest = ingredientTable;
          }
        }
      }
      return closest;
    }
  }
  //method to collect ingredients from the ingredient table
  getFood(ingredientTable) {
    if (!this.pause) {
      //if the ingredient table doesn't exist anymore, stop trying to use it
      if (ingredientTable === null || !ingredientTable.exist) {
        //if the table still exists as an object, make it available again
        if (ingredientTable !== null){
          ingredientTable.taken = false
        }
        this.ingredientTable = null
        this.state = "wandering";
        
        return;
      }
      //calculate the distance between the employee and the ingredient table
      let distance = dist(
        this.pos.x,
        this.pos.y,
        ingredientTable.location.x,
        ingredientTable.location.y
      );
      //if the employee isn't at the table, move towards it
      if (distance > 5) {
        let direction = createVector(
          ingredientTable.location.x - this.pos.x,
          ingredientTable.location.y - this.pos.y
        );
        direction.normalize();
        direction.mult(params.workerSpeed);
        this.moveSafely(direction);
      } else {
        //find the closest available stove
        this.stove = this.findClosestStove();
        //if the employee hasn't collected ingredients and has a stove available, collect ingredients
        if (!this.ingredientsCollected && this.stove != null) {
          ingredientTable.used();
          this.ingredientsCollected = true;
        }
        //if there is an available stove, make the ingredient table available and travel to the stove
        if (this.stove != null) {
          this.ingredientTable.taken = false;
          this.ingredientTable = null;
          this.stove.taken = true;
          this.state = "travelling";
        }
      }
    }
  }
  //method to move the employee to their assigned stove
  moveToStove(stove) {
    if (!this.pause) {
      //make a target position beside the stove
      let target = createVector(stove.location.x - 20, stove.location.y + 30);
      //calculate the distance between the employee and the target
      let distance = dist(this.pos.x, this.pos.y, target.x, target.y);
      //if the employee isn't at the stove, move towards it
      if (distance > 5) {
        let direction = createVector(
          target.x - this.pos.x,
          target.y - this.pos.y
        );
        direction.normalize();
        direction.mult(params.workerSpeed);
        this.moveSafely(direction);
      //once the employee reaches the stove, start cooking
      } else {
        this.state = "cooking";
      }
    }
  }

  //method to cook the customer's food
  makeFood() {
   
      //if the stove doesn't exist anymore, stop cooking and make it available again
      if (this.stove === null || !this.stove.exist) {
        if (this.stove !== null) {
          this.stove.taken = false;
          this.stove = null;
        }
        this.state = "wandering";
        return;
      }
    
    //draw the background of the cooking progress bar
    fill(255, 0, 0);
    rect(this.pos.x - 15, this.pos.y - 30, 30, 10);

    //draw the green part of the cooking progress bar
    fill(0, 255, 0);
    rect(this.pos.x - 15, this.pos.y - 30, this.cookLength, 10);
    if (!this.pause){
    //increase the cooking progress until the food is ready
    if (this.cookLength < 30) {
      this.cookLength += this.cookSpeed;
      this.cooking = true
    }

    
      //once the cooking progress is complete, create the food
     
      if (this.cookLength >= 30) {
        let customerStillHere = false;
        //loop through the customers to check if the customer who placed the order still exists
        for (let i = 0; i < customers.length; i++){
          if (customers[i] === this.order){
            customerStillHere = true;
            break
          }
        }
        //if the customer no longer exists or there is no order, clear the order
        if (this.order === null || !customerStillHere){
          this.clearOrder()
          return;
        }
        //create the food and add it to the food list
        this.food = new food1(this.pos.x, this.pos.y, this.order.id);
        foods.push(this.food);
        //calculate the food quality based on the employee's speed
        this.food.foodQuality = 100 - params.workerSpeed * round(random(2, 12));
       
        //change the employee's state to complete and make the stove available again
        this.state = "complete";
        this.stove.taken = false;
        this.time = millis();
        this.cookLength = 0;
      }
     }
  }

  //method to deliver the completed food to the customer
  completeOrder() {
    if (!this.pause) {
      //make the food follow the employee while they deliver it
      if (this.food !== null) {
        this.food.pos.x = this.pos.x;
        this.food.pos.y = this.pos.y - 20;
      }
      //calculate the distance between the employee and the delivery location
      let distance = dist(this.pos.x, this.pos.y, this.orderX, this.orderY);
      //if the employee hasn't reached the delivery location, move towards it
      if (distance > 5) {
        let direction = createVector(
          this.orderX - this.pos.x,
          this.orderY - this.pos.y
        );
        direction.normalize();
        direction.mult(params.workerSpeed);
        this.moveSafely(direction);
      //once the food is delivered, reset the employee so they can get another order
      } else {
        this.state = "wandering";
        this.food = null;
        this.order = null;
        this.ingredientsCollected = false;
      }
    }
  }
  //method to clear an employee's order and reset them
  clearOrder(){
    //if the employee has a stove, make it available again
    if (this.stove !== null) {
      this.stove.taken = false;
      this.stove = null;
    }
    //if the employee has an ingredient table, make it available again
    if (this.ingredientTable !== null) {
      this.ingredientTable.taken = false;
      this.ingredientTable = null;
    }

    //remove the customers food from the global foods array
    if (this.food !== null){
      let foodIndex = foods.indexOf(this.food);
      if (foodIndex !== -1)
      {foods.splice(foodIndex,1);}
      this.food = null;}
    //reset the employee's variables so they can get a new order
    this.wanderTarget = this.pickKitchenSpot();
    this.color = color(0, 0, 255);
    this.time = millis();
     if (this.order !== null){
      this.order.assigned = false
      this.order = null
    }
    this.cookLength = 0;
    this.state = "wandering";
    this.pauseTimer = 0;
    this.cooking = false
    this.ingredientsCollected = false;
  }
  //method to stop the employee from moving or cooking
  freeze() {
    this.pause = true;
    this.cookSpeed = 0;
  }

  //method to let the employee move and cook again
  unfreeze() {
    this.pause = false;
    this.cookSpeed = 0.1
  }
}
