import { QueryProvider } from './query-provider';
import { HeroProvider } from './heroiu-povider';

type Props = {
  children: React.ReactNode;
};

export const AppProviders = ({ children }: Props) => {
  return (
    <QueryProvider>
      <HeroProvider>{children}</HeroProvider>
    </QueryProvider>
  );
};
