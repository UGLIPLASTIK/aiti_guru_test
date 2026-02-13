// 1. import `HeroUIProvider` component
import { HeroUIProvider } from '@heroui/react';

type Props = {
  children: React.ReactNode;
};
export const HeroProvider = ({ children }: Props) => {
  return <HeroUIProvider>{children}</HeroUIProvider>;
};
