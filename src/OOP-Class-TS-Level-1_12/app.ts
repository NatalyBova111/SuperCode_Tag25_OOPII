import IceCreamFlavor from "./IceCreamFlavor";

// Создание экземпляров
const vanilla = new IceCreamFlavor("Vanille", 2.5, true, "Klassisch und lecker");
const chocolate = new IceCreamFlavor("Schokolade", 2.8, true, "Für Schokoladenfans");
const strawberry = new IceCreamFlavor("Erdbeere", 2.6, false, "Fruchtig-frisch");
const pistachio = new IceCreamFlavor("Pistazie", 3.0, true);

const flavors: IceCreamFlavor[] = [vanilla, chocolate, strawberry, pistachio];

// Вывести имена всех популярных сортов
flavors.forEach(flavor => {
  if (flavor.isPopular) {
    console.log(flavor.name);
  }
});

// Вызов новых методов для каждого экземпляра
flavors.forEach(flavor => {
  flavor.printInfo();
  flavor.getTotalPrice(3); // Пример: стоимость за 3 шарика
  flavor.getLengthOfDescription();
});
