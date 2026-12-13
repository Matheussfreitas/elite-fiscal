/**
 * Conteúdo e configuração da página /lancamento (Receita de Elite! · live de lançamento).
 *
 * ⚠️  Campos entre colchetes ([PLATAFORMA DA LIVE]) vieram
 * do design como placeholder. Substitua pelos valores reais antes de publicar.
 */
import type { LeadFormText } from '../design-system'

export const LIVE: {
  day: string
  month: string
  weekdayTime: string
  platform: string
  /** Google Apps Script da planilha de leads (POST form-urlencoded: nome, email, whatsapp + UTMs). */
  sheetUrl: string
  /** Link do grupo de WhatsApp. Preenchido: redireciona 400 ms após o Lead; `null`: mostra a mensagem de sucesso. */
  thanksUrl: string | null
} = {
  day: '16',
  month: 'DEZ',
  weekdayTime: 'Quarta · 19h',
  platform: 'Google Meet',
  sheetUrl: 'https://script.google.com/macros/s/AKfycbzk4QpPklZPkEVh7qOkQdcF_Hb68HrOGvCrlXSaCBYitr3nD9dY5zGytJA3ctasBeKZ/exec',
  thanksUrl: 'https://chat.whatsapp.com/LQ1aHxulIKaFUn7bO6NwJW',
}

export const lancamento = {
  hero: {
    eyebrow: 'Receita Federal · Auditor-Fiscal e Analista-Tributário',
    title: { before: 'O edital ainda não saiu. ', accent: 'Sua preparação não precisa esperar.' },
    lead: {
      before: 'Live de lançamento gratuita da ',
      strong: 'Receita de Elite!',
      after: ', mentoria intensiva até a data da prova, com Wyllo Marques, Auditor-Fiscal da Receita Federal.',
    },
  },
  form: {
    title: 'Garanta seu lugar na live',
    fields: {
      name: { label: 'Nome', placeholder: 'Como você quer ser chamado' },
      email: { label: 'E-mail', placeholder: 'seu@email.com' },
      whatsapp: { label: 'WhatsApp', placeholder: '(00) 00000-0000' },
    },
    button: 'Quero me inscrever gratuitamente',
    sending: 'Enviando…',
    note: 'Inscrição gratuita. Depois do cadastro, você entra no grupo de WhatsApp com conteúdo diário até a live.',
    errorName: 'Informe seu nome.',
    errorEmail: 'Informe um e-mail válido.',
    errorWhatsapp: 'Informe um WhatsApp válido com DDD.',
    errorSend: 'Não foi possível enviar agora. Tente novamente.',
    success: 'Inscrição confirmada! Em breve você recebe o link do grupo de WhatsApp.',
  } satisfies LeadFormText & { title: string },
  agenda: {
    eyebrow: 'Na live do dia 16',
    title: 'O que você vai ver na live',
    text: 'Uma noite para sair com clareza sobre o próximo passo, antes de o edital ser publicado.',
    items: [
      'Por que começar antes do edital muda a sua posição na prova da Receita Federal.',
      'Como montar um plano que cabe na rotina de quem trabalha e tem pouco tempo.',
      'O que muda na preparação para Auditor-Fiscal e para Analista-Tributário.',
      'A apresentação da Receita de Elite!: como funciona, valores e condições.',
    ],
  },
  contest: {
    eyebrow: 'Receita Federal · Banca FGV',
    title: 'Dois cargos. Uma preparação que começa agora.',
    cargos: [
      { name: 'Auditor-Fiscal', prefix: 'mais de ', pay: 'R$ 24 mil', seats: '30' },
      { name: 'Analista-Tributário', prefix: 'quase ', pay: 'R$ 14 mil', seats: '116' },
    ],
  },
  seats: {
    number: '40',
    eyebrow: 'Vagas na mentoria',
    title: 'São apenas 40 vagas na mentoria.',
    text: 'É o limite para o acompanhamento continuar individual. A condição de lançamento vale até o edital sair ou a turma completar.',
  },
  mentor: {
    eyebrow: 'Seu mentor',
    first: 'Wyllo',
    last: 'Marques',
    role: 'Auditor-Fiscal da Receita Federal · Ex-AFT · 1º lugar TRT/RN',
    text: 'Mentor da Elite Fiscal. Na Receita de Elite!, acompanha individualmente o plano de cada mentorado, da contratação até o dia da prova.',
  },
  final: {
    title: { before: 'Receita Federal não se disputa no ', accent: 'improviso.' },
    dateNote: 'Horário de Brasília · gratuito',
    cta: 'Inscreva-se gratuitamente',
  },
}
