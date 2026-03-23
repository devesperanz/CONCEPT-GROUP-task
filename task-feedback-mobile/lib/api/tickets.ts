import apiClient from "../client";
import { CreateTicketRequest, Ticket } from "../types/ticket";

const endpoint = "tickets";

const getAllTickets = async (): Promise<Ticket[]> => {
  const response = await apiClient.get<Ticket[]>(`${endpoint}/tickets`);
  return response.data;
};

const createTicket = async (data: CreateTicketRequest): Promise<Ticket> => {
  const response = await apiClient.post<Ticket>(`${endpoint}/tickets`, data);
  return response.data;
};

const getSingleTicket = async (id: string): Promise<Ticket> => {
  const response = await apiClient.get<Ticket>(`${endpoint}/tickets/${id}`);
  return response.data;
};

export { createTicket, getAllTickets, getSingleTicket };
