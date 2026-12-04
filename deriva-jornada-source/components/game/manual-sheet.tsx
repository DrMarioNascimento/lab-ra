'use client'

import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'

const ITEMS = [
  'Você comanda cinco pessoas. Cada uma tem energia e hidratação, e cada ordem gasta tempo, energia e estoque (água, rações, madeira).',
  'Na ilha, o relógio da maré corre. Dê tarefas, construa abrigo e fogueira, use os botões +20 para dar água ou ração e toque em "Passar" para o tempo andar.',
  'Há mais tarefas do que pessoas: a cada hora, algumas ficam sem ninguém. Abrigo dá repouso melhor, e a fogueira reduz a fome pela metade.',
  'Antes de zarpar, cada pessoa pede o que quer levar. O limite do barco é 30 e a carga final é sua.',
  'No mar, você decide em cada cena, e pode consultar a tripulação antes. A segunda ilha é sorteada, e algumas não deixam ninguém repousar sem abrigo.',
  'Tudo fica no diário. Depois do desfecho, o diário e a Bússola mostram o seu jeito de decidir.',
]

export function ManualSheet({
  open,
  onClose,
  confirmLabel = 'Entendi',
}: {
  open: boolean
  onClose: () => void
  confirmLabel?: string
}) {
  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()}>
      <SheetContent side="bottom" className="max-h-[92dvh] rounded-t-3xl">
        <div className="flex max-h-[92dvh] flex-col gap-4 overflow-y-auto p-5 pb-8">
          <SheetHeader className="p-0">
            <p className="text-accent text-xs font-medium tracking-[0.2em] uppercase">Manual</p>
            <SheetTitle className="font-heading text-2xl font-semibold text-balance">Como funciona o DERIVA</SheetTitle>
            <SheetDescription className="text-foreground/90 pt-1 text-base leading-relaxed text-pretty">
              Nesta atividade você comanda a tripulação de um barco à deriva.
            </SheetDescription>
          </SheetHeader>
          <ul className="flex flex-col gap-2 text-sm leading-relaxed">
            {ITEMS.map((t) => (
              <li key={t} className="bg-secondary rounded-xl p-3 text-pretty">
                {t}
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground text-sm leading-relaxed text-pretty">
            Duas tripulações, com a mesma ilha e o mesmo mar, já chegaram ao fim da travessia em estados muito
            diferentes. O que decide isso começa em terra.
          </p>
          <Button className="h-12 text-base" onClick={onClose}>
            {confirmLabel}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
