 class IceCreamFlavor {
  name: string = '';
  price: number = 0;
  isPopular: boolean = false;
  description?: string;

  constructor(name: string, price: number, isPopular: boolean, description?: string) {
    this.name = name;
    this.price = price;
    this.isPopular = isPopular;
    this.description = description;
  }

  getTotalPrice(numberOfScoops: number): void {
    const total = this.price * numberOfScoops;
    console.log(`Gesamtpreis für ${numberOfScoops} Kugel(n) ${this.name}: ${total.toFixed(2)} Euro`);
  }

  printInfo(): void {
    const popularText = this.isPopular ? 'is popular' : 'is not popular';
    console.log(`Flavor ${this.name} ${popularText} and costs ${this.price.toFixed(2)} Euro.`);
  }

  getLengthOfDescription(): void {
    const length = this.description ? this.description.length : 0;
    console.log(`Description length: ${length}`);
  }
}

export default IceCreamFlavor;
