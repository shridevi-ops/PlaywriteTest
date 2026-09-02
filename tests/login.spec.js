import {test , expect} from '@playwright/test';
import { Loginpage } from '../pages/Loginpage';
import { Base_URL,  username, password } from '../utils/Envconfig';

test('Login to appliation', async ({page}) => 
    {
    const loginpage = new Loginpage(page)
    await page.goto(Base_URL);
    await loginpage.login(username, password);
});

// test('Login to appliation', async ({ page}) => {
// page.goto('https://www.saucedemo.com/');
// await page.fill('input[name="user-name"]', 'standard_user');
// await page.fill('input[name="password"]', 'secret_sauce');
// await page.click('input[name="login-button"]');

// })