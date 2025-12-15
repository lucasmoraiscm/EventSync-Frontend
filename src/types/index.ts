export interface AuthResponse {
  access_token: string;
  token_type: string;
}

export interface User {
  id: number;
  nome: string;
  email: string;
  cidade: string;
  foto_url: string;
  role: 'participante' | 'organizador';
  visibilidade_participacao: boolean;
}

export interface Event {
  id: number;
  organizador_id: number;
  titulo: string;
  descricao: string;
  local: string;
  local_url?: string;
  data_inicio: string;
  data_fim: string;
  tipo: 'gratuito' | 'pago';
  preco: number;
  status: 'rascunho' | 'publicado' | 'inscricoes_abertas' | 'inscricoes_encerradas' | 'finalizado' | 'cancelado';
  banner_url?: string;
  exige_aprovacao: boolean;
  max_inscricoes?: number;
  n_checkins_permitidos: number;
  carga_horaria?: number;
  organizador?: User
}

export interface Checkin {
  id: number;
  timestamp: string;
  metodo: string;
}

export interface Registration {
  id: number;
  event_id: number;
  user_id: number;
  status: 'pendente' | 'aprovada' | 'recusada' | 'aguardando_pagamento';
  created_at: string;
  event?: Event;
  user?: User;
  checkins: Checkin[];
}

export interface VirtualCardData {
  registration_id: number;
  event_title: string;
  participant_name: string;
  status: string;
  qr_code_data: string;
}

export type RegisterInputs = {
  nome: string;
  email: string;
  senha: string;
  cidade: string;
  foto_url: string;
  role: 'participante' | 'organizador';
};

export type LoginFormInputs = {
  email: string;
  senha: string;
};

export type EditProfileInputs = {
  nome: string;
  cidade: string;
  foto_url: string;
  visibilidade_participacao: boolean;
};

export type EventInputs = {
  titulo: string;
  descricao: string;
  local: string;
  local_url: string;
  data_inicio: string;
  data_fim: string;
  tipo: 'gratuito' | 'pago';
  preco: number;
  exige_aprovacao: boolean;
  banner_url: string;
  max_inscricoes: number | null;
  n_checkins_permitidos: number;
  carga_horaria: number | null;
};
