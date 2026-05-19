import { api } from './api';
import type { ApiResponse, Lead, LeadFilters, PaginationMeta } from '@/types';

interface LeadsResponse {
  data: Lead[];
  meta: PaginationMeta;
}

export const leadService = {
  getLeads: async (filters: LeadFilters): Promise<LeadsResponse> => {
    const params = new URLSearchParams();
    if (filters.page) params.set('page', String(filters.page));
    if (filters.status) params.set('status', filters.status);
    if (filters.source) params.set('source', filters.source);
    if (filters.search) params.set('search', filters.search);
    if (filters.sort) params.set('sort', filters.sort);

    const res = await api.get<ApiResponse<Lead[]>>(`/leads?${params.toString()}`);
    return { data: res.data.data ?? [], meta: res.data.meta! };
  },

  getLead: async (id: string): Promise<Lead> => {
    const res = await api.get<ApiResponse<Lead>>(`/leads/${id}`);
    return res.data.data!;
  },

  createLead: async (data: {
    name: string;
    email: string;
    status?: string;
    source: string;
  }): Promise<Lead> => {
    const res = await api.post<ApiResponse<Lead>>('/leads', data);
    return res.data.data!;
  },

  updateLead: async (
    id: string,
    data: Partial<{ name: string; email: string; status: string; source: string }>
  ): Promise<Lead> => {
    const res = await api.put<ApiResponse<Lead>>(`/leads/${id}`, data);
    return res.data.data!;
  },

  deleteLead: async (id: string): Promise<void> => {
    await api.delete(`/leads/${id}`);
  },

  exportCsv: async (filters: LeadFilters): Promise<Blob> => {
    const params = new URLSearchParams();
    if (filters.status) params.set('status', filters.status);
    if (filters.source) params.set('source', filters.source);
    if (filters.search) params.set('search', filters.search);
    if (filters.sort) params.set('sort', filters.sort);

    const res = await api.get(`/leads/export?${params.toString()}`, {
      responseType: 'blob',
    });
    return res.data as Blob;
  },
};
