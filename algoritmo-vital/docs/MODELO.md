# Algoritmo Vital · modelo fisiológico

Versão do motor: 1.0 (31/12/2026). Este documento é da versão de projeto: não aparece para o aluno.

O organismo é um adulto de 70 kg. O tempo anda em passos (1, 2, 10 ou 30 minutos, conforme a sala). As regulagens ficam como estão até uma peça mudar.

## Equações

| Tema | Equação no motor | Fonte |
|---|---|---|
| Débito cardíaco | DC = FC × VS | Guyton & Hall, 2021 |
| Frank-Starling | VS = 110 mL × contratilidade × (1 − e^(−Vs/1,5)) × fator de enchimento; Vs = volume estressado | Guyton & Hall, 2021 (curva); forma exponencial é escolha do modelo |
| Volume estressado | Vs = volume de sangue − 3,5 L + 0,2 L × nível de venoconstrição − sangue parado nas pernas e na pele + bomba muscular | Guyton & Hall, 2021; Rowell, 1974 |
| Enchimento em FC alta | fator = 1 − 0,004 × (FC − 160), acima de 160 bpm | Simplificação do modelo |
| Pressão | PAM = DC ÷ condutância total (cérebro e coração + vísceras + músculo + pele, em paralelo) | Guyton & Hall, 2021 |
| Vasoconstrição | condutância das vísceras × (1 − 0,07 × nível)⁴ | Lei de Poiseuille |
| Hiperemia do músculo | condutância = repouso + 0,06 L/min/mmHg por L/min de VO₂ acima do repouso; abre em 1 min e fecha em 3 min | Ajuste do modelo para dar fluxo muscular de 80 a 85% do débito no esforço forte (Rowell, 1974) |
| Sangramento | perda = taxa do cenário × PAM ÷ 90 | Simplificação: fluxo pelo corte proporcional à pressão |
| Ventilação alveolar | VA = FR × (VC − 0,15 L) | West, 2012 |
| Gás carbônico | PaCO₂ = 0,863 × VCO₂ ÷ VA, com atraso de 2 min | West, 2012 |
| Gás alveolar | PAO₂ = FiO₂ × (PB − 47) − PaCO₂ ÷ 0,8; PaO₂ = PAO₂ − (3 + 5 × VO₂) | West, 2012; gradiente alvéolo-arterial crescente com o esforço é simplificação |
| Saturação | S = 1 ÷ (1 + 23.400 ÷ (PO₂³ + 150 × PO₂)) | Severinghaus, 1979 |
| Conteúdo de O₂ | CaO₂ = 1,34 × Hb × S + 0,003 × PaO₂ (mL/dL), Hb = 15 g/dL | West, 2012 |
| pH | pH = 6,1 + log(HCO₃⁻ ÷ (0,0301 × PaCO₂)); HCO₃⁻ = 24 − (lactato − 1) | Henderson-Hasselbalch |
| Oxigênio no músculo | chega = fluxo muscular × CaO₂ × 0,85 (extração máxima) | Princípio de Fick |
| Lactato | sobe 4,8 mmol/L por litro de O₂ em déficit; retirada de 5% por minuto do que passa de 1 mmol/L | di Prampero & Ferretti, 1999 (equivalente de O₂ do lactato) |
| Calor produzido | VO₂ × 20,9 kJ/L × 0,8 no esforço | Equivalente calórico do O₂; eficiência mecânica de 20% |
| Calor levado à pele | fluxo da pele × 3,85 kJ/L/°C × (T central − T da pele) | Rowell, 1974 |
| Calor perdido | menor valor entre (evaporação + troca seca) e o calor levado à pele; 2.430 kJ por litro de suor evaporado | Sawka et al., 2007 |
| Temperatura | ΔT = (produzido − perdido) × tempo ÷ (3,47 kJ/kg/°C × 70 kg) | Calor específico do corpo |
| Sódio | Na⁺ = cátions trocáveis ÷ água corporal total (42 L no início) | Edelman et al., 1958 (forma simplificada) |
| Água e plasma | 12% da água perdida ou ganha sai do plasma ou entra nele | Sawka et al., 2007 (ordem de grandeza) |
| Estômago | passa adiante até 1,2 L/h | Sawka et al., 2007 |
| Depois do esforço | parado em pé: 0,5 L de sangue nas pernas e sem bomba muscular; deitado com as pernas para cima: 0,4 L de volta | Halliwill et al., 2013 |

## Valores de repouso conferidos nos testes

DC 4,9 L/min · PAM 91 mmHg · VA 4,2 L/min · PaCO₂ 40 mmHg · PaO₂ 95 mmHg · saturação 97% · pH 7,40 · sódio 140 mmol/L · temperatura estável em 37,0 °C a 22 °C.

## Limites do jogo

São convenções do jogo, escolhidas perto de valores de livro. Não são critérios clínicos.

| Limite | Valor | Comentário |
|---|---|---|
| Pressão baixa | PAM < 60 mmHg | Perto do piso da autorregulação do fluxo cerebral |
| Pressão alta | PAM > 160 mmHg | Convenção |
| Rim e intestino | fluxo < 40% do repouso | Só na Sala da Pressão. No esforço forte esse fluxo cai mais que isso sem dano: por isso o limite não vale nas outras salas |
| Gás carbônico | PaCO₂ > 50 ou < 26 mmHg | Convenção |
| Saturação | < 80% | Convenção |
| Lactato | > 10 mmol/L | Convenção |
| Temperatura | ≥ 40,0 °C | Limiar usual de colapso pelo calor |
| Perda de água | ≥ 4% da massa | Convenção |
| Ganho de água | > 0,3% da massa | Beber mais do que se perde é o fator de risco da hiponatremia do exercício (Hew-Butler et al., 2015) |
| Sódio | < 130 ou > 150 mmol/L | Faixa de chegada: 135 a 145 |
| Estômago | > 0,8 L parados | Convenção |

## Simplificações declaradas ao aluno

Cada sala mostra, depois de aberta, "O que o modelo deixa de fora". O manual diz que os números vêm de um modelo simplificado e não servem para decidir sobre uma pessoa.

Outras simplificações, não mostradas ao aluno:

- Sem barorreflexo nem quimiorreflexo automáticos: quem regula é o jogador. Nas salas em que um sistema não é o assunto, ele roda no automático (coração na Sala do Fôlego e na do Sal; respiração nas salas do Calor, do Sal e da Prova).
- O suor da Sala do Sal tem 85 a 88 mmol/L de sódio: é um organismo que sua muito sal, de propósito, para o sódio pesar na decisão.
- Hemoglobina fixa: a perda de sangue não muda a concentração no tempo da sala.
- A temperatura da pele depende só do clima (27 + 0,25 × temperatura do ar).

## Referências

- di Prampero PE, Ferretti G. The energetics of anaerobic muscle metabolism. Respir Physiol. 1999;118:103-115.
- Edelman IS, Leibman J, O'Meara MP, Birkenfeld LW. Interrelations between serum sodium concentration, serum osmolarity and total exchangeable sodium, total exchangeable potassium and total body water. J Clin Invest. 1958;37:1236-1256.
- Guyton AC, Hall JE. Textbook of Medical Physiology. 14th ed. Elsevier; 2021.
- Halliwill JR, Buck TM, Lacewell AN, Romero SA. Postexercise hypotension and sustained postexercise vasodilatation. Exp Physiol. 2013;98:7-18.
- Hew-Butler T, et al. Statement of the Third International Exercise-Associated Hyponatremia Consensus Development Conference. Clin J Sport Med. 2015;25:303-320.
- Rowell LB. Human cardiovascular adjustments to exercise and thermal stress. Physiol Rev. 1974;54:75-159.
- Sawka MN, et al. American College of Sports Medicine position stand: exercise and fluid replacement. Med Sci Sports Exerc. 2007;39:377-390.
- Severinghaus JW. Simple, accurate equations for human blood O₂ dissociation computations. J Appl Physiol. 1979;46:599-602.
- West JB. Respiratory Physiology: The Essentials. 9th ed. Lippincott Williams & Wilkins; 2012.

As referências foram citadas de memória por quem montou o modelo e não foram reabertas uma a uma nesta versão. Falta a conferência do professor.
