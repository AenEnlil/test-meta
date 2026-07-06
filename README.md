# CJS

CodeceptJS tests reported to Testomat.io.

## 1. Setup

```
cd test-meta
npm install
```

## 2. Importing tests into Testomatio

Set `TESTOMATIO` to your project API key (and `TESTOMATIO_URL` if you're
reporting to a self-hosted or beta instance) and run codeceptjs:

```
TESTOMATIO_URL=https://beta.testomat.io TESTOMATIO=<your-api-key> npx check-tests@latest CodeceptJS "tests.js"
```

## 3. Running tests with Testomatio reporting

Set `TESTOMATIO` to your project API key (and `TESTOMATIO_URL` if you're
reporting to a self-hosted or beta instance) and run codeceptjs:

```
TESTOMATIO_URL=https://beta.testomat.io TESTOMATIO=<your-api-key> npx codeceptjs run
```
