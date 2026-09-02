//import { Loginlocators } from '../locators/Loginlocators.js'

export const Loginlocators = 
{
    usernameInput : 'input[name="user-name"]',
    passwordInput : 'input[name="password"]',
    loginButton : 'input[name="login-button"]'
}

export class Loginpage
 {
    constructor(page) 
    {
       this.page = page;
    }

    async login(username, password) {
        await this.page.fill(Loginlocators.usernameInput, username);
        await this.page.fill(Loginlocators.passwordInput, password);
        await this.page.click(Loginlocators.loginButton);
    }
}
