"use client";
import Image from "next/image";
import { useState } from "react";

export function Gallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  return (
    <div className="gallery">
      <Image
        className="gallery-main"
        src={images[active]}
        alt={
          active
            ? `Detalhe ilustrativo de ${name}`
            : `Imagem ilustrativa de ${name}`
        }
        width={620}
        height={410}
        priority
      />
      <div className="thumbnails">
        {images.map((image, index) => (
          <button
            key={image}
            aria-pressed={index === active}
            aria-label={index ? "Exibir detalhe" : "Exibir imagem principal"}
            onClick={() => setActive(index)}
          >
            <Image src={image} alt="" width={90} height={65} />
          </button>
        ))}
      </div>
    </div>
  );
}
