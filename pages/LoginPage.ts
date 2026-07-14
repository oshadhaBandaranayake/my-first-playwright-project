import { Page, Locator } from '@playwright/test';
// This class represents the Login Page
export class LoginPage {
// 1. Store the page object
readonly page: Page;
// 2. Define all locators (elements on this page)
readonly usernameInput: Locator;
readonly passwordInput: Locator;
readonly loginButton: Locator;
readonly errorMessage: Locator;

// 3. Constructor - runs when we create a LoginPage object
constructor(page: Page) {
this.page = page;
// Set up all locators here - only in ONE place!
this.usernameInput = page.locator('#username');
this.passwordInput = page.locator('#password');
this.loginButton = page.locator('#submit');
this.errorMessage = page.locator('#error');
}
// 4. Define actions (what you can DO on this page)
async goto() {
await this.page.goto('https://practicetestautomation.com/practice-test-login/');
}
async login(username: string, password: string) {
await this.usernameInput.fill(username);
await this.passwordInput.fill(password);
await this.loginButton.click();
}
async getErrorMessage(): Promise<string> {
return await this.errorMessage.innerText();
}
}