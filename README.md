## install jest
cd JTesting
npm init =y
npm install jest --save-dev
package.json
"scripts": {
    "test": "jest"
  },

   -- for checking weather jest is installed
 npm list jest
jtesting@1.0.0 C:\Users\banda\JTesting
└── jest@30.5.2
## To run test in this repo
npm install
npm test

## to see the coverahe of testing i.e to get covergae report
"scripts": {
    "test": "jest",
    "coverage":"jest --coverage"
  },
  npm run coverage
  file:///C:/Users/banda/JTesting/coverage/lcov-report/index.html