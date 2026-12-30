# Appium Android automation

Implement using Java 11+, Maven, TestNG and Appium 2. Suggested structure: BaseTest for driver setup/teardown, BasePage for shared waits/actions, page classes for Login and Checkout, and separate test classes.

Required tests: valid login; invalid password shows validation and does not authenticate; checkout rejects empty/invalid card details with clear validation. Prefer accessibility IDs/resource IDs, use explicit waits, avoid Thread.sleep, keep test data outside test methods, and use assertions with useful failure messages.

Record device/emulator, app version, command, actual result and screenshots. Do not claim a test passed until it has run.