export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQ: FaqItem[] = [
  {
    q: "O que é o NinjaPlayer e qual a relação com o Ninja+ e o código 98653?",
    a: "O NinjaPlayer é a plataforma de streaming IPTV de alta estabilidade, totalmente compatível com o aplicativo Ninja+. Ao instalar o app na sua Smart TV, TV Box ou celular, você utiliza o código oficial de ativação 98653 junto com suas credenciais recebidas no WhatsApp para liberar mais de 35.000 canais, filmes e séries em 4K.",
  },
  {
    q: "O NinjaPlayer trava em horários de pico ou jogos de futebol?",
    a: "Não. Nossa arquitetura opera com compressão H265 (HEVC), balanceamento de carga inteligente e servidores CDN otimizados para rotas brasileiras. Isso garante fluidez contínua em 4K, Full HD e HD mesmo durante finais de campeonatos e eventos pay-per-view.",
  },
  {
    q: "Em quais aparelhos e protocolos o NinjaPlayer funciona?",
    a: "Funciona em Smart TVs (Samsung Tizen, LG webOS, Android TV, Google TV e Roku), TV Box, Amazon Fire Stick, celulares Android, iPhone (iOS), computadores Windows/Mac e receptores MAG. Suportamos os protocolos M3U, MAG, HLS, MPEGTS e RTMP.",
  },
  {
    q: "Posso fazer um teste grátis do NinjaPlayer antes de assinar?",
    a: "Sim. Você solicita o teste grátis diretamente pelo nosso WhatsApp, recebe as instruções com o código 98653 em poucos minutos e testa a estabilidade, a qualidade 4K e o catálogo completo no seu aparelho antes de fechar qualquer plano.",
  },
  {
    q: "Quais são os planos e formas de pagamento do NinjaPlayer?",
    a: "Oferecemos 4 planos com o mesmo catálogo completo de 35.000+ canais: Mensal (R$35), Trimestral (R$90), Semestral (R$170) e Anual (R$280). O pagamento é processado com segurança via Pix, cartão de crédito ou boleto pelo link oficial de assinatura.",
  },
  {
    q: "Como funciona o suporte técnico após a assinatura?",
    a: "Nosso atendimento é 100% humano pelo WhatsApp (+55 62 98265-8713), todos os dias. Ajudamos na instalação do app Ninja+, configuração do código 98653, inserção da lista M3U, ajustes de rede e renovação sem perder seus favoritos.",
  },
];

export const FULL_FAQ: FaqItem[] = [
  ...HOME_FAQ,
  {
    q: "Qual velocidade de internet preciso para assistir em 4K sem buffering?",
    a: "Graças à eficiência do codec H265, conexões a partir de 10 Mbps já rodam Full HD com folga, e a partir de 25 Mbps entregam 4K estável. Recomendamos cabo Ethernet na Smart TV ou rede Wi-Fi 5 GHz próxima ao roteador.",
  },
  {
    q: "O catálogo inclui conteúdo adulto, infantil e canais legendados?",
    a: "Sim. Todos os planos do NinjaPlayer incluem Desenhos e programação Kids, filmes e séries dublados e legendados, esportes completos e a categoria Adulto (+18) protegida por senha parental.",
  },
  {
    q: "Quantas telas posso conectar simultaneamente?",
    a: "Cada assinatura padrão libera 1 acesso simultâneo por vez (você pode instalar em vários aparelhos e usar um de cada vez). Precisa de telas simultâneas para a família? Solicite pontos extras pelo WhatsApp.",
  },
  {
    q: "Como faço para renovar meu plano NinjaPlayer sem perder a lista?",
    a: "Basta chamar nossa equipe no WhatsApp antes do vencimento ou usar o link de pagamento oficial. Sua conta permanece com o mesmo login, favoritos, histórico e organização intactos.",
  },
];
