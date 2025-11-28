//définir l'interface
interface Véhicule {
  make: string;
  model: string;
  year: number;
  start(): void;
}

//Implémenter la class
class Voiture implements Véhicule {
  constructor(
    public make: string,
    public model: string,
    public year: number
  ) {}

  start(): void {
    console.log("Car engine started");
  }
}

//instance
const voiture = new Voiture("BMW", "Z8", 2025);
voiture.start();
