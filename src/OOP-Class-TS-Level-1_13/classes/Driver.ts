
import { Car } from "./Car";
import { CarType } from "./CarType";

export class Driver {
  firstName: string;
  lastName: string;
  age: number;
  car: Car;
  private _licenseFromYear: number;

  constructor(
    firstName: string,
    lastName: string,
    age: number,
    car: Car,
    licenseFromYear: number
  ) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
    this.car = car;
    this._licenseFromYear = licenseFromYear;
  }

  public get licenseFromYear(): number {
    return this._licenseFromYear;
  }

  public getCarType(): CarType {
    return this.car.carType;
  }
}
