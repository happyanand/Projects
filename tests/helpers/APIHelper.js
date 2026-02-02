const { expect } = require('@playwright/test');

async function captureCallActionApi(page, triggerAction, options) {
  let apiBody = null;

  const listener = async (res) => {
    if (
      res.url().includes(options.urlContains) &&
      res.status() === 200
    ) {
      apiBody = await res.json();
      console.log(
        'Call Action API Response:\n',
        JSON.stringify(apiBody, null, 2)
      );
    }
  };

  page.on('response', listener);

  await triggerAction();

  // ✅ wait for correct response
  await expect.poll(
    () =>
      apiBody && apiBody.message === options.expectedMessage
        ? apiBody
        : null,
    { timeout: 30_000 }
  ).not.toBeNull();

  // ✅ validations
  expect(apiBody.statusCode).toBe(1);
  expect(apiBody.message).toBe(options.expectedMessage);

  page.off('response', listener);

  return apiBody;
}

module.exports = { captureCallActionApi };
