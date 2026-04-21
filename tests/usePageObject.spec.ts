import { test } from '@playwright/test'
import { PageManager } from '../page-objects/pageManager'
import { faker } from '@faker-js/faker'
import { argosScreenshot } from "@argos-ci/playwright";

test.beforeEach(async ({ page }) => {
    await page.goto('/')
})

test('navigate to Form page', { tag: ['@smoke', '@regression'] }, async ({ page }) => {
    const pm = new PageManager(page)
    await pm.navigateTo().formLayoutPage()
    await pm.navigateTo().datepickerPage()
    await pm.navigateTo().toastrPage()
    await pm.navigateTo().tooltipPage()
    await pm.navigateTo().smartTablePage()
})

test('parametrized method @smoke', async ({ page }) => {
    const pm = new PageManager(page)
    // Test data generation using faker library
    const randomFullName = faker.person.fullName()
    const randomEmail = `${randomFullName.replace(' ', '')}${faker.number.int(1000)}@gmail.com`

    await pm.navigateTo().formLayoutPage()
    await pm.onFormLayoutPage().submitUsingTheGridFormWithCredentialsAndSelectOptions(process.env.USER_NAME!, process.env.PASSWORD!, 'Option 2')
    await page.screenshot({ path: 'screenshot/formLayoutsPage.png' })
    // Save the screenshot as a buffer and log it as a base64 string
    // const buffer = await page.screenshot()
    // console.log(buffer.toString('base64'))

    await pm.onFormLayoutPage().submitInlineFormWithNameEmailAndCheckbox(randomFullName, randomEmail, false)
    await page.locator('nb-card', { hasText: "Inline form" }).screenshot({ path: 'screenshot/inlineForm.png' })

    await pm.navigateTo().datepickerPage()
    await pm.onDatepickerPage().selectCommonDatepickerDateFromToday(0)
    await pm.onDatepickerPage().selectDatepickerWithRangeFromToday(2, 4)
})

test.only('testing with argos ci', { tag: ['@smoke', '@regression'] }, async ({ page }) => {
    const pm = new PageManager(page)
    await pm.navigateTo().formLayoutPage()
    await argosScreenshot(page, "form layout page");
    await pm.navigateTo().datepickerPage()
    await argosScreenshot(page, "datepicker page");
})