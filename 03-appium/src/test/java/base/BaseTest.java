package base;

import io.appium.java_client.android.AndroidDriver;
import org.openqa.selenium.remote.DesiredCapabilities;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import java.net.URL;
import java.time.Duration;

public class BaseTest {
    protected AndroidDriver driver;

    @BeforeMethod
    public void setUp() throws Exception {
        String server = System.getenv().getOrDefault("APPIUM_SERVER", "http://127.0.0.1:4723");
        String app = System.getenv("ANDROID_APP");
        if (app == null || app.isBlank()) throw new IllegalStateException("Set ANDROID_APP to the downloaded demo APK path.");
        DesiredCapabilities caps = new DesiredCapabilities();
        caps.setCapability("platformName", "Android");
        caps.setCapability("appium:automationName", "UiAutomator2");
        caps.setCapability("appium:deviceName", System.getenv().getOrDefault("ANDROID_DEVICE", "Android Emulator"));
        caps.setCapability("appium:app", app);
        caps.setCapability("appium:newCommandTimeout", 120);
        driver = new AndroidDriver(new URL(server), caps);
        driver.manage().timeouts().implicitlyWait(Duration.ZERO);
    }

    @AfterMethod(alwaysRun = true)
    public void tearDown() {
        if (driver != null) driver.quit();
    }
}