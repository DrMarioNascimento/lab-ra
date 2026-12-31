// Palavras Cruzadas · Integração: banco próprio de dicas, com o nível de cada uma.
// t = resposta (uma palavra; duas palavras entram juntas), d = dica, n = nível (compreender | aplicar | analisar | avaliar).
// Valores no padrão de Guyton & Hall, 2021, e West, 2012. A resposta não pode aparecer dentro da própria dica.
window.BANCO_CRUZADAS = [
  // Compreender: função ou relação, sem dar o nome
  { t: 'Bohr', n: 'compreender', d: 'Efeito que faz a hemoglobina soltar mais O₂ onde há mais CO₂ e mais acidez.' },
  { t: 'Haldane', n: 'compreender', d: 'Efeito que faz o sangue soltar CO₂ quando recebe O₂ no pulmão.' },
  { t: 'Bicarbonato', n: 'compreender', d: 'Forma em que viaja a maior parte do CO₂ que sai do músculo.' },
  { t: 'Capilar', n: 'compreender', d: 'Vaso onde o sangue anda mais devagar, porque a área somada é a maior de todas.' },
  { t: 'Arteríola', n: 'compreender', d: 'Vaso que, com um pequeno ajuste de calibre, mais muda o fluxo de um tecido.' },
  { t: 'Linfa', n: 'compreender', d: 'Sobra do líquido filtrado no tecido, que volta ao sangue por outro caminho.' },
  { t: 'Fick', n: 'compreender', d: 'Princípio que liga o consumo de O₂ ao débito cardíaco e à diferença arteriovenosa.' },
  { t: 'Inspiração', n: 'compreender', d: 'Fase da respiração em que mais sangue volta ao átrio direito.' },
  { t: 'Starling', n: 'compreender', d: 'Nome das forças que decidem se o líquido sai ou entra no vaso de troca.' },
  { t: 'Poiseuille', n: 'compreender', d: 'Lei que mostra o peso do raio do vaso sobre a resistência.' },

  // Aplicar: conta ou cenário curto
  { t: 'Sessenta', n: 'aplicar', d: 'Débito cardíaco de 6 L/min com frequência de 100 bpm. Volume sistólico, em mL.' },
  { t: 'Cinquenta', n: 'aplicar', d: 'Consumo de 250 mL de O₂ por minuto e débito cardíaco de 5 L/min. Diferença arteriovenosa, em mL de O₂ por litro.' },
  { t: 'Mil', n: 'aplicar', d: 'Débito de 5 L/min e 200 mL de O₂ em cada litro de sangue arterial. Oferta de O₂ aos tecidos, em mL/min.' },
  { t: 'Dezesseis', n: 'aplicar', d: 'O raio de um vaso dobra. A resistência fica quantas vezes menor?' },
  { t: 'Quatro', n: 'aplicar', d: 'Ventilação de 6 L/min, 12 respirações e 150 mL de espaço morto. Ventilação alveolar, em L/min, arredondada.' },
  { t: 'Cem', n: 'aplicar', d: 'Ao nível do mar: 150 − (40 ÷ 0,8). PO₂ do alvéolo, em mmHg.' },
  { t: 'Doze', n: 'aplicar', d: 'Volume corrente de 500 mL e ventilação de 6 L/min. Respirações por minuto.' },
  { t: 'Noventa', n: 'aplicar', d: 'Pressão de 120 por 75 mmHg. Pressão arterial média, em mmHg.' },
  { t: 'Edema', n: 'aplicar', d: 'A pressão nas veias sobe e a do capilar sobe junto. O que aparece no tecido?' },
  { t: 'Albumina', n: 'aplicar', d: 'O fígado doente produz menos desta proteína e o tornozelo incha.' },
  { t: 'Direita', n: 'aplicar', d: 'No músculo ativo, com mais CO₂ e mais calor, a curva da hemoglobina vai para a...' },
  { t: 'Óxido nítrico', n: 'aplicar', d: 'Mais fluxo raspando o endotélio libera este gás, que dilata a artéria (duas palavras).' },

  // Analisar: causa e efeito, achar a peça que mudou
  { t: 'Ventilação', n: 'analisar', d: 'Na acidose metabólica, o pulmão compensa aumentando a...' },
  { t: 'Extração', n: 'analisar', d: 'A oferta de O₂ cai e o consumo continua igual. Para dar conta, o tecido aumenta a...' },
  { t: 'Débito', n: 'analisar', d: 'Na anemia, com menos O₂ em cada litro de sangue, o coração segura a oferta aumentando o ... cardíaco.' },
  { t: 'Perfusão', n: 'analisar', d: 'Embolia pulmonar: o alvéolo continua recebendo ar. O que faltou nessa região?' },
  { t: 'Hipóxia', n: 'analisar', d: 'Estímulo que fecha a arteríola do pulmão e abre a do músculo.' },
  { t: 'Adenosina', n: 'analisar', d: 'Sobra quando o músculo gasta ATP mais rápido do que repõe, e relaxa o vaso ao lado.' },
  { t: 'Carotídeo', n: 'analisar', d: 'Na altitude, a PaO₂ cai para 55 mmHg e a respiração acelera. Corpo que percebeu a queda.' },
  { t: 'Bulbo', n: 'analisar', d: 'Ao prender a respiração, o CO₂ sobe e a vontade de respirar nasce aqui.' },
  { t: 'Vago', n: 'analisar', d: 'Na expiração, a frequência cardíaca cai. Nervo responsável.' },
  { t: 'Simpático', n: 'analisar', d: 'No exercício, fecha os vasos do rim e do intestino, enquanto o músculo ativo escapa do seu efeito.' },
  { t: 'Miocárdio', n: 'analisar', d: 'Tecido que já retira quase todo o O₂ em repouso e, por isso, depende de receber mais sangue.' },
  { t: 'Espessura', n: 'analisar', d: 'No edema pulmonar, a troca piora porque aumentou esta característica da membrana.' },
  { t: 'Área', n: 'analisar', d: 'No enfisema, a troca piora porque diminuiu esta característica da membrana.' },
  { t: 'Trânsito', n: 'analisar', d: 'Débito cardíaco muito alto encurta o tempo de ... da hemácia no capilar pulmonar.' },
  { t: 'Venosa', n: 'analisar', d: 'A oferta de O₂ cai e o consumo não muda. Qual saturação cai primeiro, a arterial ou a outra?' },
  { t: 'Alcalose', n: 'analisar', d: 'Respirar demais por ansiedade derruba o CO₂. Distúrbio ácido-base que aparece.' },
  { t: 'Frequência', n: 'analisar', d: 'Em repouso, a pessoa treinada tem o mesmo débito com volume sistólico maior. O que ficou menor?' },

  // Avaliar: escolher a melhor entre duas saídas
  { t: 'Hemoglobina', n: 'avaliar', d: 'Anemia com saturação de 98%. Para subir a oferta de O₂, o que rende mais: dar oxigênio ou repor esta proteína?' },
  { t: 'Shunt', n: 'avaliar', d: 'PaO₂ baixa que quase não melhora com oxigênio a 100%. Entre hipoventilação e esta outra causa, qual explica melhor?' },
  { t: 'Raio', n: 'avaliar', d: 'Para baixar a resistência de um vaso, o que pesa mais: cortar o comprimento pela metade ou dobrar esta medida?' },
  { t: 'Profunda', n: 'avaliar', d: 'Mesma ventilação por minuto. Qual respiração leva mais ar aos alvéolos: a rápida e curta ou a lenta e...?' },
  { t: 'Fluxo', n: 'avaliar', d: 'Para o coração receber mais O₂ no esforço, o que funciona: retirar mais O₂ do sangue ou aumentar este valor nas coronárias?' },
];
