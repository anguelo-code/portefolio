import Image from "next/image";

export function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <Image src="/images/logo-anguelo-transparent.png" alt="" width={768} height={768} />
    </span>
  );
}
