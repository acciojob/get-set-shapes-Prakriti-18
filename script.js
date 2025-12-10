//complete this code
class Rectangle {
	constructor(width, height) {
    this._width = width;
    this._height = height;
  }

  // Getter for width
  get width() {
    return this._width;
  }

  // Getter for height
  get height() {
    return this._height;
  }

  // Area of rectangle
  getArea() {
    return this._width * this._height;
  }
}

class Square extends Animal {
	constructor(side) {
    // call Rectangle constructor with width = height = side
    super(side, side);
    this._side = side;
  }

  // Perimeter of square
  getPerimeter() {
    return 4 * this._side;
  }
}

// Do not change the code below this line
window.Rectangle = Rectangle;
window.Square = Square;
