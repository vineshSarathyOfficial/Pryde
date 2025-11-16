import Image from "next/image";

export const PackageImageComponent = ({
  src,
  alt,
  onClick,
  text,
  selectedPackage,
}: {
  src: any;
  alt: string;
  onClick?: () => void;
  text: string;
  selectedPackage?: { alt: string } | null;
}) => {
  return (
    <div className="flex flex-col items-center max-w-[150px]">
      <div
        className={`package-image rounded flex items-center justify-center transition-all duration-300 cursor-pointer 
        ${alt === selectedPackage?.alt ? 'selected' : 'not-selected'}`}
        onClick={onClick}
      >
        <Image className="pryde-product-image" src={src} alt={alt} unoptimized quality={100} />
      </div>
      <p className="package-title-text text-center mt-2">{text}</p>
    </div>
  );
};
