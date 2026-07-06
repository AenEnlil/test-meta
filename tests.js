const { meta } = require('@testomatio/reporter');

Feature('Suite1 @Sa90d7ec7')


Scenario('Test1 @T61faa1d3', async ({ I, TodosPage }) => {
  meta({'browser': "firefox", "workers": 2})
  const result = 1 + 1;
  if (result === 2) {
    console.log('Test passed!');
  }
});


Scenario('Test2 @T6a35be88', async ({ I, TodosPage }) => {
  meta({'browser': "chrome", "workers": 1})
  const result = 1 + 1;
  if (result === 2) {
    console.log('Test passed!');
  } else {
    throw new Error('Test failed: result is not 3');
  }
});
