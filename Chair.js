"use strict"
class chair extends furniture {
  constructor(l, t,id) {
    super(l);
    this.table = t;
    this.group = this.table.id
    this.id = id
  }

  display() {
    // Checks if the table in constructor to see if it exists and if chairs per table is less than or the same value as the GUI. If it does, the chair exists, otherwise, it doesn't.
    if (this.table.exist && this.location <= params.chairs) {
      this.exist = true;
    } else {
      this.exist = false;
    }
    
    // When chairs exist, they are placed clockwise around the table starting from the top.
    if (this.exist){
      if (this.location == 1) {
        // Top chair
        circle(this.table.location.x + 25, this.table.location.y - 20, 20);
      } else if (this.location == 2) {
        // Right chair
        circle(this.table.location.x + 70, this.table.location.y + 25, 20);
      } else if (this.location == 3) {
        // Bottom chair
        circle(this.table.location.x + 25, this.table.location.y + 70, 20);
      } else if (this.location == 4) {
        // Left chair
        circle(this.table.location.x - 20, this.table.location.y + 25, 20);
      }
    } else {
    }
  }

  // Helps to give position information for navigation of customers
  getposition() {
  if (this.location === 1) {
    return createVector(this.table.location.x + 25, this.table.location.y - 20);
  } else if (this.location === 2) {
    return createVector(this.table.location.x + 70, this.table.location.y + 25);
  } else if (this.location === 3) {
    return createVector(this.table.location.x + 25, this.table.location.y + 70);
  } else if (this.location === 4) {
    return createVector(this.table.location.x - 20, this.table.location.y + 25);
  }
}
}
