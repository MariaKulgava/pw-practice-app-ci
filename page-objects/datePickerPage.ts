import { Page, expect } from "@playwright/test";
import { HelperBase } from "./helperBase";

export class DatepickerPage extends HelperBase {

    constructor(page: Page) {
        super(page)
    }

    async selectCommonDatepickerDateFromToday(numberOfDayFromToday: number) {
        const inputFormPicker = this.page.getByPlaceholder('Form Picker')
        await inputFormPicker.click()
        const dateToAssert = await this.selectDateInTheCalendar(numberOfDayFromToday)
        await expect(inputFormPicker).toHaveValue(dateToAssert)
    }

    async selectDatepickerWithRangeFromToday(startDayFromToday: number, endDayFromToday: number) {
        const inputFormPicker = this.page.getByPlaceholder('Range Picker')
        await inputFormPicker.click()
        const startDateToAssert = await this.selectDateInTheCalendar(startDayFromToday)
        const endDateToAssert = await this.selectDateInTheCalendar(endDayFromToday)
        await expect(inputFormPicker).toHaveValue(`${startDateToAssert} - ${endDateToAssert}`)
    }

    async selectDateInTheCalendar(numberOfDayFromToday: number) {
        let date = new Date()
        date.setDate(date.getDate() + numberOfDayFromToday);
        const expectedDate = date.getDate().toString()
        const expectedMonthShot = date.toLocaleString('En-US', { month: 'short' })
        const expectedMonthLong = date.toLocaleString('En-US', { month: 'long' })
        const expectedYear = date.getFullYear()
        const dateToAssert = `${expectedMonthShot} ${expectedDate}, ${expectedYear}`
        console.log('dateToAssert = ' + dateToAssert)

        let calendarMonthAndYear = await this.page.locator('nb-calendar-view-mode').textContent()
        const expectedMonthAndYear = ` ${expectedMonthLong} ${expectedYear}`
        console.log('expectedMonthAndYear = ' + expectedMonthAndYear)

        while (!calendarMonthAndYear.includes(expectedMonthAndYear)) {
            await this.page.locator('nb-calendar-pageable-navigation [data-name="chevron-right"]').click()
            calendarMonthAndYear = await this.page.locator('nb-calendar-view-mode').textContent()
        }

        await this.page.locator('.day-cell.ng-star-inserted').getByText(expectedDate, { exact: true }).click()
        return dateToAssert
    }

}