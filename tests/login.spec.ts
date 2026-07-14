import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage'; // Import our page class
 
// This variable is shared across tests in this file:
let loginPage: LoginPage;

// beforeEach runs BEFORE every test automatically;
test.beforeEach(async ({ page }) => {
  
loginPage = new LoginPage(page);
await loginPage.goto(); // Go to login page before each test
});

test('Test 1 - successful login', async ({ page }) => {

// No need to goto() again - beforeEach did it!
await loginPage.login('student', 'Password123'); // Login!
// Check we landed on success page
await expect(page).toHaveURL(/logged-in-successfully/);
});


test('Test 2 - failed login - wrong password', async ({ page }) => {

// No need to goto() again! 
await loginPage.login('student', 'bad-pass');
// Check error message
await expect(loginPage.errorMessage).toBeVisible();
});

