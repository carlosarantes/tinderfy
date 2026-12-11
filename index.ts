import puppeteer, { Page } from 'puppeteer';
import promptSync from 'prompt-sync';

import { DonJuan } from './src/services'
import { toSnakeCase } from './src/utils';

const prompt = promptSync({ sigint: true });

// Basic prompt


const TEMP_FOLDER = './temp';

async function sendMessage() {
    
}

(async () => {
  // await donJuan.learnIt();
  // const donJuan = new DonJuan();
 // const girl =  await donJuan.analyseProfile(['./temp/profile.jpeg', './temp/profile1.jpeg', './temp/profile2.jpeg']);
  // console.log('GIRL ... ', girl)
  // const message =  await donJuan.createMessage(girl);
  //console.log('MESSAGE ... ', message)
})();

console.log('***** Welcome to Tinderfy *****\n')

let tinderPage: Page

async function run() {
  const browser = await puppeteer.launch({
    headless: false,
    browser: 'chrome',
    userDataDir: 'browser_data'
  });
  



  const currentPages = await browser.pages();
  if (currentPages.length > 0) {
    tinderPage = currentPages[0] as Page
  } else {
    tinderPage = await browser.newPage()
  }

  // await tinderPage.setViewport({ width: 1336, height: 720 });


  await tinderPage.setUserAgent(
    `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36`,
    {
      architecture: "x86",
      bitness: "64",
      mobile: false,
      model: "",
      platform: "Windows",
      platformVersion: "15.0.0",
    }
  );

  await tinderPage.goto('https://tinder.com/');

  const girlName = toSnakeCase('Ana Maria');

  await tinderPage.screenshot({
    path: `./${TEMP_FOLDER}/${girlName}.png`,
    type: 'jpeg',
    captureBeyondViewport: true,
    fullPage: true,
  });
 
    const donJuan = new DonJuan();
    await donJuan.learnIt();
    const girl =  await donJuan.analyseProfile([ `./${TEMP_FOLDER}/${girlName}.png` ]);
    console.log('GIRL ... ', girl)
    const message =  await donJuan.createMessage(girl);
    console.log('MESSAGE ... ', message)


  console.log('1. Liker mode, like many girls as possible')
  console.log('2. Break the ice with...\n')

   let option = '';
   while (!['1', '2'].includes(option)) {
    if (option) {
      console.log('Invalid option. Please choose again.')
    }
    
    option = prompt('Choose one option:');
   }

   switch (option) {
    case '1':
      console.log('Liker mode selected')
      break;
    case '2':
      console.log('Break the ice mode selected')
      break;  
    default:
      console.log('Invalid option selected')
      break;
   }
}

run();