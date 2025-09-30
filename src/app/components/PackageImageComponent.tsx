import Image from "next/image";

export const PackageImageComponent = ({
  src,
  alt,
  onClick,
  text,
  selectedPackage,
}: {
  src: string;
  alt: string;
  onClick?: () => void;
  text: string;
  selectedPackage: { alt: string } | null;
}) => {
  return (
    <div className="flex flex-col items-center max-w-[150px]">
      <div
        className={`package-image shadow rounded flex items-center justify-center transition-all duration-300 hover:shadow-lg cursor-pointer 
        ${alt === selectedPackage?.alt ? 'selected' : 'not-selected'}`}
        onClick={onClick}
      >
        <Image src={src} alt={alt} />
      </div>
      <p className="package-title-text text-center mt-2">{text}</p>
    </div>
  );
};
