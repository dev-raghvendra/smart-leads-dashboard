import { Response } from 'express';
import { FilterQuery } from 'mongoose';
import { Lead, ILead } from '../models/Lead';
import { AppError } from '../utils/AppError';
import { asyncHandler } from '../utils/asyncHandler';
import { AuthRequest, ApiResponse, LeadSource, LeadStatus, PaginationMeta } from '../types';

const PAGE_LIMIT = 10;

interface LeadQuery {
  page?: string;
  status?: LeadStatus;
  source?: LeadSource;
  search?: string;
  sort?: 'latest' | 'oldest';
}

interface CreateLeadBody {
  name: string;
  email: string;
  status?: LeadStatus;
  source: LeadSource;
}

interface UpdateLeadBody {
  name?: string;
  email?: string;
  status?: LeadStatus;
  source?: LeadSource;
}

const buildFilter = (query: LeadQuery, userId: string, role: string): FilterQuery<ILead> => {
  const filter: FilterQuery<ILead> = {};

  if (role === 'sales') {
    filter.createdBy = userId;
  }

  if (query.status) {
    filter.status = query.status;
  }

  if (query.source) {
    filter.source = query.source;
  }

  if (query.search) {
    const searchRegex = new RegExp(query.search, 'i');
    filter.$or = [{ name: searchRegex }, { email: searchRegex }];
  }

  return filter;
};

export const getLeads = asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
  const query = req.query as LeadQuery;
  const page = Math.max(1, parseInt(query.page ?? '1', 10));
  const skip = (page - 1) * PAGE_LIMIT;
  const sortOrder = query.sort === 'oldest' ? 1 : -1;

  const userId = req.user!.userId;
  const role = req.user!.role;
  const filter = buildFilter(query, userId, role);

  const [leads, total] = await Promise.all([
    Lead.find(filter)
      .sort({ createdAt: sortOrder })
      .skip(skip)
      .limit(PAGE_LIMIT)
      .populate('createdBy', 'name email'),
    Lead.countDocuments(filter),
  ]);

  const totalPages = Math.ceil(total / PAGE_LIMIT);
  const meta: PaginationMeta = {
    page,
    limit: PAGE_LIMIT,
    total,
    totalPages,
    hasNextPage: page < totalPages,
    hasPrevPage: page > 1,
  };

  const response: ApiResponse<typeof leads> = {
    success: true,
    data: leads,
    meta,
  };

  res.status(200).json(response);
});

export const getLead = asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
  const lead = await Lead.findById(req.params.id).populate('createdBy', 'name email');
  if (!lead) {
    throw new AppError('Lead not found', 404);
  }

  if (req.user!.role === 'sales' && lead.createdBy._id.toString() !== req.user!.userId) {
    throw new AppError('Forbidden: you can only view your own leads', 403);
  }

  res.status(200).json({ success: true, data: lead });
});

export const createLead = asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
  const body = req.body as CreateLeadBody;
  const lead = await Lead.create({
    ...body,
    createdBy: req.user!.userId,
  });

  res.status(201).json({ success: true, message: 'Lead created', data: lead });
});

export const updateLead = asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
  const lead = await Lead.findById(req.params.id);
  if (!lead) {
    throw new AppError('Lead not found', 404);
  }

  if (req.user!.role === 'sales' && lead.createdBy.toString() !== req.user!.userId) {
    throw new AppError('Forbidden: you can only update your own leads', 403);
  }

  const body = req.body as UpdateLeadBody;
  Object.assign(lead, body);
  await lead.save();

  res.status(200).json({ success: true, message: 'Lead updated', data: lead });
});

export const deleteLead = asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
  const lead = await Lead.findById(req.params.id);
  if (!lead) {
    throw new AppError('Lead not found', 404);
  }

  if (req.user!.role === 'sales' && lead.createdBy.toString() !== req.user!.userId) {
    throw new AppError('Forbidden: you can only delete your own leads', 403);
  }

  await lead.deleteOne();
  res.status(200).json({ success: true, message: 'Lead deleted' });
});

export const exportLeadsCsv = asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
  const query = req.query as LeadQuery;
  const userId = req.user!.userId;
  const role = req.user!.role;
  const filter = buildFilter(query, userId, role);
  const sortOrder = query.sort === 'oldest' ? 1 : -1;

  const leads = await Lead.find(filter).sort({ createdAt: sortOrder });

  const headers = ['Name', 'Email', 'Status', 'Source', 'Created At'];
  const rows = leads.map((lead) => [
    lead.name,
    lead.email,
    lead.status,
    lead.source,
    lead.createdAt.toISOString(),
  ]);

  const csv = [headers, ...rows]
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    .join('\n');

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename=leads-export.csv');
  res.status(200).send(csv);
});
