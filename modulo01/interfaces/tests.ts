import type { WebActions } from "./web-actions";
import { PlaywrightHelper } from "./playwright-helper";

function addToCartFlow(ui: WebActions): void {
   
     ui.click("#add-to-cart-button");
     const title = ui.getText("#product-title");
     console.log(`    -> product title: ${title}`);
     console.log(`    -> checkout visible: ${ui.isVisible("#checkout-btn")}`);


}

addToCartFlow(new PlaywrightHelper);