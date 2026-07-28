import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="text-6xl">🇹🇱</div>
        <Image src="/profile.png" alt="Logo" width={320} height={320} />
        <h1>Hi this is Apeltohik your future president of Timor-Leste </h1>
      </main>
    </div>
  );
}
