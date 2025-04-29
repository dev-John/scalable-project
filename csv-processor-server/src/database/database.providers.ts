import typeormConfig from './configs/typeorm.config';
import { Tokens } from './database.tokens';

export const databaseProviders = [
  {
    provide: Tokens.DATABASE_PROVIDER,
    useFactory: async () => {
      const dataSource = typeormConfig;
      return dataSource.initialize();
    },
  },
];
