import Image from "next/image";
import type { Device } from "../_data/content";

// Simple device frames drawn in CSS, in the site's colours.
export default function DeviceFrame({
  device,
  src,
  alt,
  w,
  h,
}: {
  device: Device;
  src: string;
  alt: string;
  w: number;
  h: number;
}) {
  const img = (
    <Image
      src={src}
      alt={alt}
      width={w}
      height={h}
      sizes={device === "iphone" ? "(max-width: 720px) 80vw, 320px" : "(max-width: 720px) 100vw, 1000px"}
    />
  );

  if (device === "mac") {
    return (
      <figure className="frame frame-mac">
        <div className="mac-screen">
          <span className="mac-cam" aria-hidden />
          {img}
        </div>
        <div className="mac-base" aria-hidden />
      </figure>
    );
  }

  return (
    <figure className={`frame frame-${device}`}>
      {device === "iphone" && <span className="iphone-island" aria-hidden />}
      <div className="frame-screen">{img}</div>
    </figure>
  );
}
