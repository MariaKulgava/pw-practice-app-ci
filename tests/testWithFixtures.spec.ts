import { test } from '../test-options'
import { faker } from '@faker-js/faker'

// related with test-options.ts
test('parametrized method', async ({ pageManager }) => {
    const randomFullName = faker.person.fullName()
    const randomEmail = `${randomFullName.replace(' ', '')}${faker.number.int(1000)}@gmail.com`

    await pageManager.onFormLayoutPage().submitUsingTheGridFormWithCredentialsAndSelectOptions(process.env.USER_NAME!, process.env.PASSWORD!, 'Option 2')
    await pageManager.onFormLayoutPage().submitInlineFormWithNameEmailAndCheckbox(randomFullName, randomEmail, false)
})