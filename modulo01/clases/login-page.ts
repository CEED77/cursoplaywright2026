import { BasePage } from "./base-Page";

export class LoginPage extends BasePage{

    private usernameInput: string = "@username";
    private passwordInput: string = "#password";
    private submitButton: string = "#login-btn";

constructor (baseUrl:string){
       super(baseUrl);
}

   typeUsername(username:string){
        console.log(`Typing "${username}" in ${this.usernameInput}`);
}

   typePassword(password:string){
        console.log(`Typing "${password}" in ${this.passwordInput}`);
}

  enterCredentials(username:string, password:string){
     console.log(`Typing "${username}" in ${this.usernameInput}`);
     console.log(`Typing "${password}" in ${this.passwordInput}`);

}

  clicklogin():void{
        console.log(`Clicking on ${this.submitButton}`);
    }

    perfomLogin(username:string, password:string){
        this.navigate("/login");
        this.waitforload();
        this.enterCredentials(username, password);
        this.clicklogin();
    }

    }

    const loginPageDemo = new LoginPage("https://example.com");
    loginPageDemo.perfomLogin("admin", "admin123");
    

