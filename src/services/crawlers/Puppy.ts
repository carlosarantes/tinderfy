import { exit } from 'process';
import puppeteer, { Browser, Page } from 'puppeteer';

import { TINDER_URLS } from '../../constants/tinder_urls';
import {
  DISLIKE_BUTTON_SEL,
  LIKE_BUTTON_SEL,
} from '../../constants/tinder_selectors';

export default class Puppy {
  _browser: Browser | undefined;
  _currentPage: Page | undefined;

  static async create(): Promise<Puppy> {
    const instance = new Puppy();
    await instance.init();
    return instance;
  }

  private async init() {
    this._browser = await puppeteer.launch({
      headless: false,
      browser: 'chrome',
      userDataDir: 'browser_data',
    });
    const context = this._browser.defaultBrowserContext();
    await context.overridePermissions(TINDER_URLS.HOME, ['geolocation']);

    const currentPages = await this._browser.pages();
    if (currentPages.length > 0) {
      this._currentPage = currentPages[0] as Page;
    } else {
      this._currentPage = await this._browser.newPage();
    }

    await this._currentPage.setUserAgent(
      `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36`,
      {
        architecture: 'x86',
        bitness: '64',
        mobile: false,
        model: '',
        platform: 'Windows',
        platformVersion: '15.0.0',
      }
    );

    await this._currentPage.goto(TINDER_URLS.HOME);

    this._browser.on('disconnected', () => {
      console.log('Browser disconnected. Attempting to reconnect...');
      exit(0);
    });
  }

  async likeCurrentGirl(): Promise<void> {
    try {
      const likeButton = await this._currentPage?.waitForSelector(
        LIKE_BUTTON_SEL,
        {
          timeout: 10000,
        }
      );

      await likeButton?.click({ delay: 700 });
    } catch (error) {
      console.log('Error clicking like button:', error);
    }
  }

  async dislikeCurrentGirl(): Promise<void> {
    try {
      const dislikeButton = await this._currentPage?.waitForSelector(
        DISLIKE_BUTTON_SEL,
        {
          timeout: 10000,
        }
      );

      await dislikeButton?.click({ delay: 700 });
    } catch (error) {
      console.log('Error clicking dislike button:', error);
    }
  }

  analyseGirlAndVote(): void {
    throw new Error('Method not implemented.');
  }

  sendMessage(): Promise<void> {
    throw new Error('Method not implemented.');
  }
}
