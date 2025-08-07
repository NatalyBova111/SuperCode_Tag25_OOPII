
import { Car } from "./classes/Car";
import { Driver } from "./classes/Driver";
import { CarType } from "./classes/CarType";

const car1 = new Car("Toyota", 2020, 70, CarType.SUV);
const car2 = new Car("BMW", 2018, 120, CarType.Coupe);
const car3 = new Car("Volkswagen", 2022, 90, CarType.Hatchback);

const driver1 = new Driver("Anna", "Müller", 28, car1, 2018);
const driver2 = new Driver("Tom", "Schneider", 35, car2, 2010);
const driver3 = new Driver("Elena", "Fischer", 24, car3, 2021);

const drivers: Driver[] = [driver1, driver2, driver3];

drivers.forEach(driver => {
  console.log(
    `${driver.firstName} ${driver.lastName}, ${driver.age} Jahre alt, fährt einen ${driver.car.brand} (Baujahr: ${driver.car.constructionYear}, Typ: ${driver.getCarType()}), aktuelle Geschwindigkeit: ${driver.car.currentSpeed} km/h (${driver.car.getSpeedInfo()})`
  );
  console.log(`Führerschein seit: ${driver.licenseFromYear}`);
});
