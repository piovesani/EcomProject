type ContainerProps = {
    children: React.ReactNode;
}

export const Container = ({ children }: ContainerProps) => {
  return (
    <div className="w-full flex justify-center mx-auto">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-2 lg:px-8">
        {children}
      </div>
    </div>
  );
}

