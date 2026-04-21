import { test, expect } from '@playwright/test';

// run tests in this file in parallel
test.describe.configure({ mode: 'parallel' })

test.beforeEach(async ({ page }) => {
    await page.goto('/')
})

test.describe('Form Layouts page @block', () => {
    // if you want to retry only tests in this describe block
    test.describe.configure({ retries: 0 })
    // if you want to run tests in this describe block in serial
    test.describe.configure({ mode: 'serial' })

    test.beforeEach(async ({ page }) => {
        await page.getByText('Forms').click()
        await page.getByText('Form Layouts').click()
    })

    test('input fields', async ({ page }, testInfo) => {
        // if you want to do something before retrying the test (you can check if the test is being retried using testInfo.retry property)s
        if (testInfo.retry) {
            console.log('This test is being retried')
        }

        const usingTheGridEmailInput = page.locator('nb-card', { hasText: "Using the Grid" })
            .getByRole('textbox', { name: "Email" })

        await usingTheGridEmailInput.fill('test@test.com')
        await usingTheGridEmailInput.clear()
        await usingTheGridEmailInput.pressSequentially('test2@test.com')

        // generic assertion
        const inputValue = await usingTheGridEmailInput.inputValue()
        expect(inputValue).toEqual('test2@test.com')

        // locator assertion
        await expect(usingTheGridEmailInput).toHaveValue('test2@test.com')

    })

    test('radio fields', async ({ page }) => {
        const usingTheGridForm = page.locator('nb-card', { hasText: "Using the Grid" })

        // await usingTheGridForm.getByLabel('Option 1').check({ force: true })
        const radioButton1 = usingTheGridForm.getByRole('radio', { name: 'Option 2' })
        await radioButton1.check({ force: true })

        // generic assertion
        const radioStatus = await radioButton1.isChecked()
        await expect(usingTheGridForm).toHaveScreenshot()

        // expect(radioStatus).toBeTruthy()
        // // locator assertion
        // await expect(radioButton1).toBeChecked()

        // const radioButton2 = usingTheGridForm.getByRole('radio', { name: 'Option 2' })
        // await radioButton2.check({ force: true })
        // expect(await radioButton2.isChecked()).toBeTruthy()
        // expect(await radioButton1.isChecked()).toBeFalsy()

    })

})

test('checkboxes', async ({ page }) => {
    await page.getByText('Modal & Overlays').click()
    await page.getByText('Toastr').click()

    const checkbox1 = page.getByRole('checkbox', { name: 'Hide on click' })
    const checkbox2 = page.getByRole('checkbox', { name: 'Prevent arising of duplicate toast' })

    await checkbox1.uncheck({ force: true })
    await checkbox2.check({ force: true })

    const allBoxes = page.getByRole('checkbox')
    for (const box of await allBoxes.all()) {
        await box.uncheck({ force: true })
        expect(await box.isChecked()).toBeFalsy()
    }
})

test('lists and dropdowns', async ({ page }) => {
    const dropdownMenu = page.locator('ngx-header nb-select')
    await dropdownMenu.click()

    page.getByRole('list') // when the list has UL tag
    page.getByRole('listitem') // when the list has LI tag

    const listItems = page.locator('nb-option-list nb-option')
    // verify all values
    await expect(listItems).toHaveText(['Light', 'Dark', 'Cosmic', 'Corporate'])
    // select one value
    await listItems.filter({ hasText: 'Dark' }).click()
    const header = page.locator('nb-layout-header')
    await expect(header).toHaveCSS('background-color', 'rgb(34, 43, 69)')

    const colors = {
        "Light": "rgb(255, 255, 255)",
        "Dark": "rgb(34, 43, 69)",
        "Cosmic": "rgb(50, 50, 89)",
        "Corporate": "rgb(255, 255, 255)"
    }

    await dropdownMenu.click()
    for (const color in colors) {
        await listItems.filter({ hasText: color }).click()
        await expect(header).toHaveCSS('background-color', colors[color])
        if (color != 'Corporate')
            await dropdownMenu.click()
    }

})

test('tooltips', async ({ page }) => {
    await page.getByText('Modal & Overlays').click()
    await page.getByText('Tooltip').click()

    const tooltipCard = page.locator('nb-card', { hasText: 'Tooltip Placements' })
    await tooltipCard.getByRole('button', { name: 'Top' }).hover()

    page.getByRole('tooltip') // if you have a role tooltip created
    const tooltipText = await page.locator('nb-tooltip').textContent()
    expect(tooltipText).toEqual('This is a tooltip')

})

test('browser dilog box', async ({ page }) => {
    await page.getByText('Tables & Data').click()
    await page.getByText('Smart Table').click()

    page.on('dialog', dialog => {
        expect(dialog.message()).toEqual('Are you sure you want to delete?')
        dialog.accept()

    })

    await page.getByRole('table').locator('tr', { hasText: 'mdo@gmail.com' }).locator('.nb-trash').click()
    await expect(page.locator('table tr').first()).not.toHaveText('mdo@gmail.com')

})

test('tables', async ({ page }) => {
    await page.getByText('Tables & Data').click()
    await page.getByText('Smart Table').click()

    // 1 get the row by any text in this row
    const targetRowByEmail = page.getByRole('row', { name: 'twitter@outlook.com' })
    await targetRowByEmail.locator('.nb-edit').click()
    const inputAge = page.locator('input-editor').getByPlaceholder('Age')
    await inputAge.clear()
    await inputAge.fill('35')
    await page.locator('.nb-checkmark').click()

    // 2 get the row based on the value in spec coloumn
    await page.locator('.ng2-smart-pagination-nav').getByText('2').click()
    const targetRowById = page.getByRole('row', { name: '11' }).filter({ has: page.locator('td').nth(1).getByText('11') })
    await targetRowById.locator('.nb-edit').click()
    const inputEmail = page.locator('input-editor').getByPlaceholder('E-mail')
    await inputEmail.clear()
    await inputEmail.fill('test@test.com')
    await page.locator('.nb-checkmark').click()
    await expect(targetRowById.locator('td').nth(5)).toHaveText('test@test.com')

    // 3 test filter of the table
    const ages = ['20', '30', '40', '200']

    for (let age of ages) {
        const filterByAge = page.locator('input-filter').getByPlaceholder('Age')
        await filterByAge.clear()
        await filterByAge.fill(age)
        await page.waitForTimeout(500)

        let ageRows = page.locator('tbody tr')

        for (let row of await ageRows.all()) {
            let value = await row.locator('td').last().textContent()

            if (age == '200') {
                expect(await page.getByRole('table').textContent()).toContain('No data found')
            } else {
                expect(value).toEqual(age)
            }

        }
    }

})

test('datepicker', async ({ page }) => {
    await page.getByText('Forms').click()
    await page.getByText('Datepicker').click()

    const inputFormPicker = page.getByPlaceholder('Form Picker')
    await inputFormPicker.click()

    let date = new Date()
    date.setDate(date.getDate() + 15);
    const expectedDate = date.getDate().toString()
    const expectedMonthShot = date.toLocaleString('En-US', { month: 'short' })
    const expectedMonthLong = date.toLocaleString('En-US', { month: 'long' })
    const expectedYear = date.getFullYear()
    const dateToAssert = `${expectedMonthShot} ${expectedDate}, ${expectedYear}`
    console.log('dateToAssert = ' + dateToAssert)

    let calendarMonthAndYear = await page.locator('nb-calendar-view-mode').textContent()
    const expectedMonthAndYear = ` ${expectedMonthLong} ${expectedYear}`
    console.log('expectedMonthAndYear = ' + expectedMonthAndYear)

    while (!calendarMonthAndYear.includes(expectedMonthAndYear)) {
        await page.locator('nb-calendar-pageable-navigation [data-name="chevron-right"]').click()
        calendarMonthAndYear = await page.locator('nb-calendar-view-mode').textContent()
    }

    await page.locator('[class="day-cell ng-star-inserted"]').getByText(expectedDate, { exact: true }).click()
    await expect(inputFormPicker).toHaveValue(dateToAssert)
})

test('sliders', async ({ page }) => {
    // Update attribute
    const tempGauge = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger circle')
    await tempGauge.evaluate(node => {
        node.setAttribute('cx', '232.623')
        node.setAttribute('cy', '232.623')
    })
    await tempGauge.click()

    // Mouse movement
    const tempBox = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger')
    await tempBox.scrollIntoViewIfNeeded()

    const box = await tempBox.boundingBox()
    const x = box.x + box.width / 2
    const y = box.y + box.width / 2
    await page.mouse.down()
    await page.mouse.move(x + 100, y)
    await page.mouse.move(x + 100, y + 100)
    await page.mouse.up()
    await expect(tempBox).toContainText('30')

})

