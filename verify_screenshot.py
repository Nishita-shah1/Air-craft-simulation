
import os
import time
from playwright.sync_api import sync_playwright

def verify():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        try:
            print("Navigating to app...")
            page.goto("http://localhost:3000")

            # Wait for title
            page.wait_for_selector("h1:has-text('Simulation Request Portal')")

            # Create a dummy image file
            if not os.path.exists("test_image.png"):
                with open("test_image.png", "wb") as f:
                    f.write(os.urandom(1024))

            # Upload file
            print("Uploading file...")
            file_input = page.locator("input[type='file']")
            file_input.set_input_files("test_image.png")

            # Wait for preview
            page.wait_for_selector("img[alt='Selected Asset']")

            # Screenshot
            print("Taking screenshot...")
            page.screenshot(path="verification_screenshots/verification.png")
            print("Screenshot saved.")

        except Exception as e:
            print(f"Error during verification: {e}")
            exit(1)
        finally:
            if os.path.exists("test_image.png"):
                os.remove("test_image.png")
            browser.close()

if __name__ == "__main__":
    verify()
