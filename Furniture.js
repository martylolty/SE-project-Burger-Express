"use strict"
class furniture{
  // A parent class for all of the furniture 
  constructor(l){
    // Location of furniture
    this.location = l

    // If furniture is being sat at or used
    this.taken = false

    // If the furniture exists
    this.exist = false
  }  
}
