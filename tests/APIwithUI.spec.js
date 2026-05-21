const { test, expect } = require('@playwright/test');

// ==================== CONFIGURATION ====================
const EMAIL = "j.strahan@everway.com";
const PASSWORD = "@Gathpara1";
// =======================================================

const BASE_URL = 'https://practice.expandtesting.com/notes/api';
const UI_URL = 'https://practice.expandtesting.com/notes/app';

test.describe('Dynamic API CRUD with Visual UI Screenshot Proof', () => {
  let noteId;
  let dynamicToken;

  test('Complete CRUD via API with UI Visual Screenshots', async ({ request, page }) => {
    
    // Set a clean desktop view size to keep layout stable
    await page.setViewportSize({ width: 1280, height: 720 });

    // --- STEP 0: UI LOGIN ---
    console.log('Step 0: Logging in via UI to capture a dynamic token...');
    await page.goto('https://practice.expandtesting.com/notes/app/login', { waitUntil: 'domcontentloaded' });
    
    const emailField = page.locator('input[data-testid="login-email"]');
    const passwordField = page.locator('input[data-testid="login-password"]');
    const submitBtn = page.locator('button[data-testid="login-submit"]');

    await emailField.fill(EMAIL);
    await passwordField.fill(PASSWORD);
    await submitBtn.click();
    
    // Wait for the dashboard redirect to complete
    await page.waitForURL(UI_URL, { waitUntil: 'load' });
    console.log('Successfully logged into the UI!');

    // DYNAMIC TOKEN EXTRACTION: Extract the exact token the web application is using right now
    dynamicToken = await page.evaluate(() => localStorage.getItem('token'));
    console.log(`Successfully intercepted live API Token: ${dynamicToken.substring(0, 15)}...`);

    // Prepare headers using the token extracted from the live session
    const apiHeaders = {
      'x-auth-token': dynamicToken,
      'Content-Type': 'application/json'
    };

    // Helper to dismiss persistent promotional pop-ups automatically
    const clearPopups = async () => {
      await page.waitForTimeout(1000); 
      const modalCloseBtn = page.locator('button:has-text("Close"):visible, button:has-text("OK"):visible, .btn-close:visible, button[aria-label="Close"]:visible');
      if (await modalCloseBtn.count() > 0) {
        await modalCloseBtn.first().click();
        await page.waitForTimeout(500);
      }
    };

    await clearPopups();


    // --- 1. CREATE VIA API ---
    console.log('\nStep 1: Creating a note via background API using dynamic session...');
    const createResponse = await request.post(`${BASE_URL}/notes`, {
      headers: apiHeaders,
      data: {
        title: 'API Created Note',
        description: 'This note was made using the extracted live token!',
        category: 'Work'
      }
    });
    
    expect(createResponse.status()).toBe(200);
    const createBody = await createResponse.json();
    noteId = createBody.data.id; 
    console.log(`Note Created with ID: ${noteId}`);

    // UI PROOF FOR CREATE: Refresh browser and confirm render
    await page.reload({ waitUntil: 'load' });
    await clearPopups(); 
    await expect(page.getByText('API Created Note').first()).toBeVisible({ timeout: 15000 });
    await page.screenshot({ path: 'tests/api_proof_1_created.png', fullPage: true });


    // --- 2. UPDATE VIA API ---
    console.log(`\nStep 2: Updating note ${noteId} via API...`);
    const updateResponse = await request.put(`${BASE_URL}/notes/${noteId}`, {
      headers: apiHeaders,
      data: {
        title: 'API Updated Note - SUCCESS',
        description: 'The background API call successfully mutated this text.',
        category: 'Work',
        completed: false
      }
    });
    expect(updateResponse.status()).toBe(200);

    // UI PROOF FOR UPDATE
    await page.reload({ waitUntil: 'load' });
    await clearPopups();
    await expect(page.getByText('API Updated Note - SUCCESS').first()).toBeVisible({ timeout: 15000 });
    await page.screenshot({ path: 'tests/api_proof_2_updated.png', fullPage: true });


    // --- 3. DELETE VIA API ---
    console.log(`\nStep 3: Deleting note ${noteId} via API...`);
    const deleteResponse = await request.delete(`${BASE_URL}/notes/${noteId}`, {
      headers: apiHeaders
    });
    expect(deleteResponse.status()).toBe(200);

    // UI PROOF FOR DELETE
    await page.reload({ waitUntil: 'load' });
    await clearPopups();
    await expect(page.getByText('API Updated Note - SUCCESS')).toHaveCount(0, { timeout: 15000 });
    await page.screenshot({ path: 'tests/api_proof_3_deleted.png', fullPage: true });
    
    console.log('\nAll API actions completed. Visual UI proof screenshots saved!');
  });
});