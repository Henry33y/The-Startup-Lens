interface NotStatementProps {
  children: string;
}

export default function NotStatement({ children }: NotStatementProps) {
  return (
    <div className="group relative w-fit select-none">
      <p className="font-inter text-3xl font-semibold uppercase leading-[1.05] tracking-[-0.04em] text-tsl-white-soft/70 transition-colors duration-300 group-hover:text-tsl-white sm:text-5xl lg:text-6xl">
        {children}
      </p>

      <span className="absolute left-0 top-1/2 h-[2px] w-full origin-left bg-tsl-blue transition-transform duration-500 ease-out group-hover:scale-x-0" />
    </div>
  );
}
