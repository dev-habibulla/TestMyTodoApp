describe('Todo App E2E Test', () => {
  beforeAll(async () => {
    await device.launchApp();
  });

  beforeEach(async () => {
    await device.reloadReactNative();
  });

  it('should launch the app, add a task, and check that it appears on screen', async () => {
    // Wait for app to be visible
    await expect(element(by.text('My Todo App'))).toBeVisible();

    // Find the input field and type a task
    await element(by.id('task-input')).typeText('Buy Milk');

    // Tap the Add button
    await element(by.id('add-button')).tap();

    // Wait for and verify that the task appears on screen
    await waitFor(element(by.text('Buy Milk')))
      .toBeVisible()
      .withTimeout(5000);

    // Verify the task text is visible
    await expect(element(by.text('Buy Milk'))).toBeVisible();
  });
});

