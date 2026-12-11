import promptSync from 'prompt-sync';

import { Puppy } from './src/services/crawlers';
import { sleep } from './src/utils';

const prompt = promptSync({ sigint: true });

console.log('***** Welcome to Tinderfy *****\n');

async function run() {
  const puppy = await Puppy.create();

  console.log('1. Liker mode, like many girls as possible');
  console.log('2. Break the ice with...\n');
  let option = '';
  while (!['1', '2'].includes(option)) {
    if (option) {
      console.log('Invalid option. Please choose again.');
    }

    option = prompt('Choose one option:');
  }

  switch (option) {
    case '1':
      console.log('Liker mode selected');
      await sleep(12);

      const mustLike = true;

      while (true) {
        await sleep(2);
        if (mustLike) {
          await puppy.likeCurrentGirl();
        } else {
          await puppy.dislikeCurrentGirl();
        }
      }

      break;
    case '2':
      await puppy.sendMessage();
      break;
    default:
      console.log('Invalid option selected');
      break;
  }
}

run();
