import { Page } from "@playwright/test";
import { HelperBase } from "./helperBase";

export class FormLayoutPage extends HelperBase {
    
    constructor(page: Page) {
        super(page)
    }

    /**
     * This method fill out the Using The Grid form with user credentials
     * @param email - user email
     * @param password - user password
     * @param option - radios option
     */
    async submitUsingTheGridFormWithCredentialsAndSelectOptions(email: string, password: string, option: string) {
        const usingTheGridForm = this.page.locator('nb-card', { hasText: "Using the Grid" })
        await usingTheGridForm.getByRole('textbox', { name: "Email" }).fill(email)
        await usingTheGridForm.getByRole('textbox', { name: "Password" }).fill(password)
        await usingTheGridForm.getByRole('radio', { name: option }).check({ force: true })
        await usingTheGridForm.getByRole('button').click()
    }

    async submitInlineFormWithNameEmailAndCheckbox(name: string, email: string, rememberMe: boolean) {
        const inlineForm = this.page.locator('nb-card', { hasText: "Inline form" })
        await inlineForm.getByRole('textbox', { name: "Jane Doe" }).fill(name)
        await inlineForm.getByRole('textbox', { name: "Email" }).fill(email)

        if (rememberMe)
            await inlineForm.getByRole('checkbox').check({ force: true })

        await inlineForm.getByRole('button').click()


    }

}