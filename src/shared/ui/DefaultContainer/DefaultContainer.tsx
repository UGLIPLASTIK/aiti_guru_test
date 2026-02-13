type Props = {
  children: React.ReactNode;
};

const DefaultContainer = ({ children }: Props) => {
  return <div className="px-7 py-6 bg-white">{children}</div>;
};

export default DefaultContainer;
