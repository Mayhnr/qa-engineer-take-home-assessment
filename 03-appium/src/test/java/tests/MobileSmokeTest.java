package tests;

import base.BaseTest;
import pages.LoginPage;
import io.appium.java_client.AppiumBy;
import org.openqa.selenium.By;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.testng.Assert;
import org.testng.annotations.Test;
import java.time.Duration;

public class MobileSmokeTest extends BaseTest {
    @Test
    public void validLoginShowsProducts() {
        LoginPage login = new LoginPage(driver);
        login.signIn(System.getenv().getOrDefault("VALID_USER", "standard_user"),
                     System.getenv().getOrDefault("VALID_PASSWORD", "secret_sauce"));
        Assert.assertTrue(login.productScreenVisible(), "Expected the products screen after valid login.");
    }

    @Test
    public void invalidPasswordShowsError() {
        LoginPage login = new LoginPage(driver);
        login.signIn(System.getenv().getOrDefault("VALID_USER", "standard_user"), "incorrect_password");
        Assert.assertTrue(login.loginErrorVisible(), "Expected a visible validation error for an incorrect password.");
    }

    @Test
    public void checkoutRejectsEmptyCardDetails() {
        LoginPage login = new LoginPage(driver);
        login.signIn(System.getenv().getOrDefault("VALID_USER", "standard_user"),
                     System.getenv().getOrDefault("VALID_PASSWORD", "secret_sauce"));
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(15));
        wait.until(ExpectedConditions.elementToBeClickable(AppiumBy.accessibilityId("test-ADD TO CART"))).click();
        driver.findElement(AppiumBy.accessibilityId("test-Cart")).click();
        wait.until(ExpectedConditions.elementToBeClickable(AppiumBy.accessibilityId("test-CHECKOUT"))).click();
        driver.findElement(AppiumBy.accessibilityId("test-FULL NAME")).sendKeys("QA Test");
        driver.findElement(AppiumBy.accessibilityId("test-ZIP/POSTAL CODE")).sendKeys("100001");
        driver.findElement(AppiumBy.accessibilityId("test-CONTINUE")).click();
        By error = AppiumBy.accessibilityId("test-Error message");
        Assert.assertTrue(wait.until(ExpectedConditions.visibilityOfElementLocated(error)).isDisplayed(),
                "Expected checkout to reject missing payment/card information.");
    }
}