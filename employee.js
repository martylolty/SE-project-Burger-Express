class Employee extends person {
  constructor(posx, posy, empNumber) {
    super(posx, posy);
    this.pos = createVector(posx, posy);
    this.radius = 10;
    this.wanderTarget = this.pickKitchenSpot();
    this.color = color(0, 0, 255);
    this.time = millis();
    this.order = null;
    this.cookLength = 0;
    this.stove = null;
    this.ingredientTable = null;
    this.cookSpeed = 0.1
    this.state = "wandering";
    this.pauseTimer = 0;
    this.employeeNumber = empNumber;
    this.orderX = 687.5;
    this.orderY = 230 + (empNumber - 1) * 30;
    this.food = null;
    this.ingredientsCollected = false;
    this.pause = false;
    this.cooking = false
  }
  pickKitchenSpot() {
    let spot = createVector(random(715, 875), random(140, 760));
    while (!this.canMoveTo(spot.x, spot.y)) {
      spot = createVector(random(715, 875), random(140, 760));
    }
    return spot;
  }
  canMoveTo(x, y) {
    if (!this.pause) {
      for (let stove of stoveList) {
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
  }

  moveSafely(direction) {
    if (!this.pause) {
      let tryX = this.pos.x + direction.x;
      let tryY = this.pos.y + direction.y;

      if (this.canMoveTo(tryX, tryY)) {
        this.pos.add(direction);
      } else if (this.canMoveTo(tryX, this.pos.y)) {
        this.pos.x = tryX;
      } else if (this.canMoveTo(this.pos.x, tryY)) {
        this.pos.y = tryY;
      }
    }
  }
  wander() {
    if (!this.pause) {
      if (this.order === null) {
        this.findOrder();
      }
      if (this.order !== null) {
        this.ingredientTable = this.findClosestIngredientTable();
        if (this.ingredientTable != null) {
          this.ingredientTable.taken = true;
          this.state = "Pick Ingredients";
          return;
        }
      }

      if (this.pauseTimer > 0) {
        this.pauseTimer -= 1;
        if (this.pauseTimer === 0) {
          this.wanderTarget = this.pickKitchenSpot();
        }
        return;
      }

      let distance = dist(
        this.pos.x,
        this.pos.y,
        this.wanderTarget.x,
        this.wanderTarget.y
      );
      if (distance > 5) {
        let direction = p5.Vector.sub(this.wanderTarget, this.pos);
        direction.normalize();
        direction.mult(params.workerSpeed);
        this.moveSafely(direction);
      } else {
        this.pauseTimer = floor(random(120, 180));
      }
    }
  }
  findOrder() {
    if (!this.pause) {
      for (let customer of customers) {
        if (customer.ordered && !customer.assigned) {
          this.order = customer;
          customer.assigned = true;
          break;
        }
      }
    }
  }

  findClosestStove() {
    if (!this.pause) {
      let shortestDistance = 1000000;
      let closest = null;
      for (let stove of stoveList) {
        if (stove.exist && !stove.taken) {
          let d = dist(
            this.pos.x,
            this.pos.y,
            stove.location.x,
            stove.location.y
          );
          if (d < shortestDistance) {
            shortestDistance = d;
            closest = stove;
          }
        }
      }
      return closest;
    }
  }

  update() {
    if (!this.pause) {
      if (this.employeeNumber <= params.employees) {
        if (!this.exist) {
          this.pos = this.pickKitchenSpot();
          this.wanderTarget = this.pickKitchenSpot();
          this.time = millis();
        }
        this.exist = true;
      } else {
        this.exist = false;
        this.ingredientsCollected = false;

        if (this.stove != null) {
          this.stove.taken = false;
          this.stove = null;
          this.cookLength = 0;
          this.state = "wandering";
        }
        if (this.order !== null) {
          this.order.assigned = false;
          this.order = null;
        }
        if (this.ingredientTable != null) {
          this.ingredientTable.taken = false;
          this.ingredientTable = null;
        }
        return;
      }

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
  if (this.state === "cooking" && this.exist) {
        this.makeFood();
      }}
  findClosestIngredientTable() {
    if (!this.pause) {
      let shortestDistance = 1000000;
      let closest = null;
      for (let ingredientTable of ingredientList) {
        if (ingredientTable.exist && !ingredientTable.taken) {
          let d = dist(
            this.pos.x,
            this.pos.y,
            ingredientTable.location.x,
            ingredientTable.location.y
          );
          if (d < shortestDistance) {
            shortestDistance = d;
            closest = ingredientTable;
          }
        }
      }
      return closest;
    }
  }
  getFood(ingredientTable) {
    if (!this.pause) {
      if (ingredientTable === null || !ingredientTable.exist) {
        if (ingredientTable !== null){
          ingredientTable.taken = false
        }
        this.ingredientTable = null
        this.state = "wandering";
        
        return;
      }
      let distance = dist(
        this.pos.x,
        this.pos.y,
        ingredientTable.location.x,
        ingredientTable.location.y
      );
      if (distance > 5) {
        let direction = createVector(
          ingredientTable.location.x - this.pos.x,
          ingredientTable.location.y - this.pos.y
        );
        direction.normalize();
        direction.mult(params.workerSpeed);
        this.moveSafely(direction);
      } else {
        this.stove = this.findClosestStove();
        if (!this.ingredientsCollected && this.stove != null) {
          ingredientTable.used();
          this.ingredientsCollected = true;
        }
        if (this.stove != null) {
          this.ingredientTable.taken = false;
          this.ingredientTable = null;
          this.stove.taken = true;
          this.state = "travelling";
        }
      }
    }
  }
  moveToStove(stove) {
    if (!this.pause) {
      let target = createVector(stove.location.x - 20, stove.location.y + 30);
      let distance = dist(this.pos.x, this.pos.y, target.x, target.y);
      if (distance > 5) {
        let direction = createVector(
          target.x - this.pos.x,
          target.y - this.pos.y
        );
        direction.normalize();
        direction.mult(params.workerSpeed);
        this.moveSafely(direction);
      } else {
        this.state = "cooking";
      }
    }
  }

  makeFood() {
    if (!this.pause) {
      if (this.stove === null || !this.stove.exist) {
        if (this.stove !== null) {
          this.stove.taken = false;
          this.stove = null;
        }
        this.state = "wandering";
        return;
      }
    }
    fill(255, 0, 0);
    rect(this.pos.x - 15, this.pos.y - 30, 30, 10);

    if (this.cookLength < 30) {
      this.cookLength += this.cookSpeed;
      this.cooking = true
    }

    fill(0, 255, 0);
    rect(this.pos.x - 15, this.pos.y - 30, this.cookLength, 10);

    if (!this.pause) {
      if (this.cookLength >= 30) {
        let customerStillHere = false;
        for (let i = 0; i < customers.length; i++){
          if (customers[i] === this.order){
            customerStillHere = true;
            break
          }
        }
        if (this.order === null || !customerStillHere){
          this.clearOrder()
          return;
        }
        this.food = new food1(this.pos.x, this.pos.y, this.order.id);
        foods.push(this.food);
        this.food.foodQuality = 100 - params.workerSpeed * round(random(2, 12));
        console.log(this.food.foodQuality);
        this.state = "complete";
        this.stove.taken = false;
        this.time = millis();
        this.cookLength = 0;
      }
    }
  }

  completeOrder() {
    if (!this.pause) {
      if (this.food !== null) {
        this.food.pos.x = this.pos.x;
        this.food.pos.y = this.pos.y - 20;
      }
      let distance = dist(this.pos.x, this.pos.y, this.orderX, this.orderY);
      if (distance > 5) {
        let direction = createVector(
          this.orderX - this.pos.x,
          this.orderY - this.pos.y
        );
        direction.normalize();
        direction.mult(params.workerSpeed);
        this.moveSafely(direction);
      } else {
        this.state = "wandering";
        this.food = null;
        this.order = null;
        this.ingredientsCollected = false;
      }
    }
  }
      clearOrder(){
      if (this.stove !== null) {
      this.stove.taken = false;
      this.stove = null;
    }
    if (this.ingredientTable !== null) {
      this.ingredientTable.taken = false;
      this.ingredientTable = null;
    }
    this.wanderTarget = this.pickKitchenSpot();
    this.color = color(0, 0, 255);
    this.time = millis();
    this.order = null;
    this.cookLength = 0;
    this.state = "wandering";
    this.pauseTimer = 0;
    this.food = null;
    this.ingredientsCollected = false;
  }
  freeze() {
    this.pause = true;
    this.cookSpeed = 0;
  }

  unfreeze() {
    this.pause = false;
    this.cookSpeed = 0.1
  }
}
