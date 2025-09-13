type ContainerProps = {
    children: React.ReactNode;
}

export const Container = ({ children }: ContainerProps) => {
  return (
    <div className="w-full flex justify-center">
      <div className="max-w-6xl w-full px-4">
        {children}
      </div>
    </div>
  );
}

