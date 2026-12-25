import { Button } from "@/components/ui/button";
export default function Home() {
  return (
    <main className="min-h-svh flex flex-col items-center justify-center text-center gap-7 p-5">
      <p className="text-xs uppercase tracking-widest">Hindustani Classical Vocalist · Kolkata</p>
      <h1 className="text-[clamp(3rem,9vw,8rem)] leading-[0.86]">
        Bishnupriya
        <br />
        Chakrabarty
      </h1>
      <Button
        size="lg"
        render={<a href="https://www.youtube.com/watch?v=M9PBmycDP5c" />}
        nativeButton={false}
      >
        Listen to Raag Bageshree
      </Button>
    </main>
  );
}
