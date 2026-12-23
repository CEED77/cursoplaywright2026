//Visibilidad de la clase: public, private, protected
    //public: es visible desde cualquier lugar
    //private: es visible solo dentro de la clase
    //protected: es visible solo dentro de la clase y sus subclases

export class BasePage {
    
    protected _baseUrl: string;
    private _timeout: number = 30_000;

    constructor(baseUrl: string) {
        this._baseUrl = baseUrl;
    }

    //getters y setters: son metodos que permiten acceder a las propiedades de la clase, y 
    // permiten validar los valores que se asignan a las propiedades. (Accessors & Mutators)

    get baseUrl(): string {
        return this._baseUrl;
    }

    get timeout(): number {
        return this._timeout;
    }

    set timeout(timeValue: number) {
        if (timeValue < 0){
        console.log("Error: Timeout value cannot be negative. Keeping previous value");
    }

    this._timeout = timeValue;
    console.log(`Timeout set to ${timeValue} ms`);
}

navigate(path:string): void{
        console.log(`Navigating to: ${this._baseUrl}${path}`);
}

waitforload(): void{
        console.log(`Waiting up to: ${this._timeout} ms for the page to load...`);

 }
  

}

/* const basePageDemo = new BasePage("https://example.com");

  console.log(`BaseUrl (getter): ${basePageDemo.baseUrl}`);
  basePageDemo.navigate("/checkout");
  basePageDemo.waitforload(); */