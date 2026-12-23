"use client";

import Image from "next/image";
import { useState } from "react";

export default function MovieDetailPoster({ img }: { img: string }) {
  const [imgSrc, setImgSrc] = useState(img);

  return <Image src={imgSrc || "/placeholder.svg"} alt="원 배틀 애프터 어나더" fill className="object-cover" sizes="(max-width:767px) 100vw, 256px" onError={() => setImgSrc("/placeholder.svg")} loading="eager" />;
}
