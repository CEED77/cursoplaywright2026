import type {WebActions} from './web-actions';

export class PlaywrightHelper implements WebActions{

    click(element:string):void{
        console.log(`[Playwright] page.locator("${element}").click();)`);
    };

    getText(element:string):string{
        console.log(`[Playwright] page.locator("${element}").innerText();`);
        return "Texto de prueba";
    }

    isVisible(element:string):boolean{
        console.log(`[Playwright] page.locator("${element}").isVisible();`);
        return true;
    }
}
