import Image from "next/image";
import Link from "next/link";
import { company } from "@/data/site";

export function Brand() {
  return (
    <Link href="/#home" className="brand" aria-label={`${company.brand} home`}>
      <span className="brand-mark" aria-hidden="true">
        <Image src="/assets/agro-2d-plain.png" alt="" width={1536} height={1024} sizes="90px" />
      </span>
      <span>{company.brand}</span>
    </Link>
  );
}
