"use client";

import Image from "next/image";
import { GameIcon } from "./game-icon";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ManualSheet } from "./manual-sheet";
import { useGame } from "./store";
import { asset, BASE } from '@/lib/asset'

export function IntroScreen() {
  const { dispatch, saved, clearSave } = useGame();
  const [manual, setManual] = useState(false);
  return (
    <main className="bg-background relative flex min-h-dvh justify-center overflow-hidden">
      <Image
        src={asset('/images/abertura-ilha.webp')}
        alt=""
        fill
        priority
        aria-hidden="true"
        className="scale-110 object-cover opacity-30 blur-2xl"
        sizes="100vw"
      />
      <div className="relative flex min-h-dvh w-full max-w-[calc(100dvh*9/16)] flex-col justify-end">
        <Image
          src={asset('/images/abertura-ilha.webp')}
          alt="Pequena ilha com palmeiras, uma cabana de palha e um barco na praia, no canto superior direito de um mar escuro ao entardecer"
          fill
          priority
          className="object-cover object-[88%_0%]"
          sizes="(max-width: 1000px) 100vw, 640px"
        />
        <div
          className="from-background via-background/60 absolute inset-0 bg-gradient-to-t to-transparent to-45%"
          aria-hidden="true"
        />
        <div className="relative mx-auto flex w-full max-w-md flex-col gap-5 px-5 pt-40 pb-8">
          <div className="flex flex-col gap-2">
            <p className="text-accent flex items-center gap-2 text-xs font-medium tracking-[0.2em] uppercase">
              <GameIcon name="ancora" size={24} className="h-5 w-auto" />
              Jornada entre ilhas
            </p>
            <h1 className="font-heading text-6xl leading-none font-bold tracking-tight text-balance">
              DERIVA
            </h1>
          </div>
          <p className="text-foreground/90 text-base leading-relaxed text-pretty">
            Nesta atividade você comanda a tripulação do DERIVA. O último barco se partiu na costa e cinco pessoas chegam à
            Ilha do Recomeço com suprimentos limitados. Repare o barco, reúna
            provisões, escolha quando zarpar e atravesse um mar que muda.
          </p>
          <div className="flex flex-col gap-2">
            {saved && (
              <Button
                size="lg"
                className="h-12 w-full text-base"
                onClick={() => dispatch({ type: "RESTORE", state: saved })}
              >
                Continuar a expedição
              </Button>
            )}
            <Button
              size="lg"
              variant={saved ? "outline" : "default"}
              className="h-12 w-full text-base"
              onClick={() => setManual(true)}
            >
              {saved ? "Modo solo: começar de novo" : "Modo solo: começar a expedição"}
            </Button>
            <p className="text-muted-foreground text-center text-xs">
              Modo solo. Da Ilha do Recomeço ao continente, passando por uma ilha que o mar sorteia.
            </p>
            <a
              href={`${BASE}/?tripulacao=1`}
              className="flex h-12 w-full items-center justify-center rounded-lg border border-white/20 bg-[linear-gradient(180deg,#ffffff1c,#ffffff06)] text-base font-medium shadow-[inset_0_1px_0_#ffffff2b,0_4px_0_var(--edge),0_8px_14px_#0006] active:translate-y-[3px]"
            >
              Modo tripulação
            </a>
            <p className="text-muted-foreground text-center text-xs">
              Modo tripulação. Você e a turma, em barcos de três a seis pessoas, com o professor.
            </p>
          </div>
        </div>
      </div>
      <ManualSheet
        open={manual}
        onClose={() => {
          setManual(false);
          clearSave();
          dispatch({ type: "START" });
        }}
      />
    </main>
  );
}
