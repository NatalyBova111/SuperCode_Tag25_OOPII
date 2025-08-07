export class Customer {
  private _name: string = "";
  private _email: string = "";
  private _address: string = "";
  private _postalCode: string = "";
  private _city: string = "";

  public get name(): string {
    return this._name;
  }
  public set name(value: string) {
    if (value.length > 60) {
      console.log("Fehler: Der Name darf maximal 60 Zeichen lang sein.");
      return;
    }
    this._name = value;
  }

  public get email(): string {
    return this._email;
  }
  public set email(value: string) {
    if (!value.includes("@") || !value.includes(".")) {
      console.log("Fehler: Die E-Mail-Adresse muss ein '@'-Zeichen und einen Punkt enthalten.");
      return;
    }
    this._email = value;
  }

  public get address(): string {
    return this._address;
  }
  public set address(value: string) {
    this._address = value;
  }

  public get postalCode(): string {
    return this._postalCode;
  }
  public set postalCode(value: string) {
    const regex = /^\d{5}$/;
    if (!regex.test(value)) {
      console.log("Fehler: Die Postleitzahl muss genau 5-stellig sein.");
      return;
    }
    const num = parseInt(value, 10);
    if (num < 0 || num > 99999) {
      console.log("Fehler: Die Postleitzahl muss zwischen 00000 und 99999 liegen.");
      return;
    }
    this._postalCode = value;
  }

  public get city(): string {
    return this._city;
  }
  public set city(value: string) {
    this._city = value;
  }
}
