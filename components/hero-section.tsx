import Image from "next/image";

export const HeroSection = () => {
  return (
    <>
      <div className="h-screen flex justify-center items-center">
        <Image src="/backgrounds/fish.webp" layout="fill" objectFit="cover" priority alt="background-image" />
        <div className="backdrop-filter: backdrop-blur-lg flex flex-col w-full h-full max-h-[450px] max-w-[450px] p-5">
          <h1 className="text-6xl">
            <span className="text-amber-500">IJ</span>sbrand
            <br />
            <span className="text-amber-500">va</span>n<br />
            <span className="text-amber-500">de</span>
            <br />
            <span className="text-amber-500">Li</span>ndt
          </h1>
          <p className="mt-5">Software/Web-Developer from the Netherlands</p>
        </div>
      </div>
    </>
  );
};
