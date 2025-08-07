
import { CarType } from "./CarType";

export class Car {
  brand: string;
  private _constructionYear: number;
  currentSpeed: number;
  carType: CarType;

  constructor(
    brand: string,
    constructionYear: number,
    currentSpeed: number = 0,
    carType: CarType = CarType.Unknown
  ) {
    this.brand = brand;
    this._constructionYear = constructionYear;
    this.currentSpeed = currentSpeed;
    this.carType = carType;
  }

  public get constructionYear(): number {
    return this._constructionYear;
  }

  public getSpeedInfo(): string {
    if (this.currentSpeed <= 40) {
      return 'Driving slowly';
    } else if (this.currentSpeed <= 70) {
      return 'Driving normally';
    } else if (this.currentSpeed <= 120) {
      return 'Driving fast';
    } else if (this.currentSpeed <= 190) {
      return 'Driving really fast';
    } else {
      return 'WTF';
    }
  }
}

