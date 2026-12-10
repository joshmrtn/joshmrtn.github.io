export default function PillButton({
  href,
  text,
}: {
  href: string;
  text: string;
}) {
  return (
    <a
      className="mx-auto flex w-[15ch] flex-col justify-evenly rounded-full
        bg-sprout-emphasis px-5 py-3 text-center font-bold text-nowrap
        shadow-2xs inset-shadow-2xs shadow-shadow inset-shadow-highlight-sprout
        transition-colors duration-300 hover:bg-sprout-muted
        hover:text-sprout-emphasis"
      href={href}
    >
      {text}
    </a>
  );
}
