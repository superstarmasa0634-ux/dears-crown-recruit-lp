type FooterProps = {
  brandName: string;
  copyright: string;
};

export function Footer({ brandName, copyright }: FooterProps) {
  return (
    <footer className="border-t border-black/[0.08] bg-[#faf7f2] px-5 pb-20 pt-14 text-center sm:pb-14 sm:pt-16">
      <p className="font-editorial text-sm tracking-[0.24em]">{brandName}</p>
      <p className="mt-4 text-[10px] tracking-wider text-black/50">{copyright}</p>
    </footer>
  );
}
