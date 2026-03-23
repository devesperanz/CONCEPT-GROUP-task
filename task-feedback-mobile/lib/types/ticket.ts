export interface Ticket {
  id: string;
  userId: string;
  ticketNumber: string;
  eventName?: string;
  eventDate?: string;
  status: 'active' | 'used' | 'expired' | 'cancelled';
  qrCode?: string;
  purchaseDate: string;
  price?: number;
}

export interface CreateTicketRequest {
  eventName?: string;
  eventDate?: string;
  quantity?: number;
  price?: number;
}
