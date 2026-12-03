class customer extends person {
  constructor(posx, posy, speed, group, id) {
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
    this.doesthechairactuallyexist = false;
    this.leavepos = createVector(625, 760);
  }
  //parent has draw

  lineup(list) {
    if (this.ordered === false) {
      let waiting = [];
      for (let i = 0; i < list.length; i++) {
        if (list[i].ordered === false) {
          waiting.push(list[i]);
        }
      }
      this.spot = waiting.indexOf(this);
      this.destination.y = 300;
      this.destination.x = 650 - this.spot * 20;
      super.movement();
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
  movetochair(chair) {
    if (this.ordered === true && this.seated === false) {
      this.destination = chair;
      this.savechair = chair;
      super.movement();
      if (dist(this.pos.x, this.pos.y, chair.x, chair.y) < 5) {
        this.seated = true;
      }
    }
  }
  lfmyfood(listf) {
    if (this.carrying === false && this.seated === true) {
      for (let i = 0; i < listf.length; i++) {
        if (listf[i].id === this.id) {
          this.food = listf[i];

          if (this.food.ready === true) {
            this.destination = this.food.pos;
            super.movement();
          }
          break;
        }
      }
    }
  }
  pickfood() {
    if (this.food !== null) {
      if (dist(this.pos.x, this.pos.y, this.food.pos.x, this.food.pos.y) < 5) {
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
      ratingList.push(this.rating);
      this.hasRated = true;
    }
  }
  reposfood() {
    if (this.savechair !== null && this.food !== null) {
      if (this.food.eat === true) {
        if (this.chair === 1) {
          this.food.pos.y = this.pos.y + 30;
        }
        if (this.chair === 2) {
          this.food.pos.y = this.pos.y + 5;
          this.food.pos.x = this.pos.x - 30;
        }
        if (this.chair === 3) {
          this.food.pos.y = this.pos.y - 30;
        }
        if (this.chair === 4) {
          this.food.pos.y = this.pos.y + 5;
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
  eatingfood() {
    if (this.food.eat === true) {
      this.food.fulleaten = true;
    }
  }
  finishedeating(listc) {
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
      }
    }
  }
  checkchairs(custlist, chairlist) {
    this.doesthechairactuallyexist = false;
    if (this.table === undefined) {
      return;
    }
    for (let i = 0; i < chairlist.length; i++) {
      if (
        chairlist[i].group === this.table &&
        chairlist[i].id === this.chair &&
        chairlist[i].exist === true
      ) {
        this.doesthechairactuallyexist = true;
        break;
      }
    }
    if (this.doesthechairactuallyexist === false) {
      this.ordered = true;
      this.destination = this.leavepos;
      super.movement();
      if (
        dist(this.pos.x, this.pos.y, this.destination.x, this.destination.y) < 5
      ) {
        custlist.splice(custlist.indexOf(this), 1);
      }
    }
  }
  checknumchairs(numchairs, listc) {
    if (this.table === undefined || this.savechair === null) {
      return;
    }
    if (this.chair > numchairs) {
      this.destination = this.leavepos;
      super.movement();
      if (
        dist(this.pos.x, this.pos.y, this.destination.x, this.destination.y) < 5
      ) {
        listc.splice(listc.indexOf(this), 1);
      }
    }
  }
}
