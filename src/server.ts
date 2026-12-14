import app from './app';
import config from './config/index';
import { initDB } from './db';



const main =async () => {
  await initDB();
  app.listen(config.PORT, () => {
  console.log(`Event Hive listening on port ${config.PORT}`)
})
};

main();

