import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import type { LeadFilters as Filters, LeadSource, LeadStatus } from '@/types';

interface LeadFiltersProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
  searchInput: string;
  onSearchChange: (value: string) => void;
}

const statusOptions = [
  { value: '', label: 'All Statuses' },
  { value: 'New', label: 'New' },
  { value: 'Contacted', label: 'Contacted' },
  { value: 'Qualified', label: 'Qualified' },
  { value: 'Lost', label: 'Lost' },
];

const sourceOptions = [
  { value: '', label: 'All Sources' },
  { value: 'Website', label: 'Website' },
  { value: 'Instagram', label: 'Instagram' },
  { value: 'Referral', label: 'Referral' },
];

const sortOptions = [
  { value: 'latest', label: 'Latest First' },
  { value: 'oldest', label: 'Oldest First' },
];

export function LeadFiltersBar({ filters, onChange, searchInput, onSearchChange }: LeadFiltersProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Input
        label="Search"
        placeholder="Name or email..."
        value={searchInput}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <Select
        label="Status"
        value={filters.status ?? ''}
        onChange={(e) =>
          onChange({ ...filters, status: (e.target.value as LeadStatus) || undefined, page: 1 })
        }
        options={statusOptions}
      />
      <Select
        label="Source"
        value={filters.source ?? ''}
        onChange={(e) =>
          onChange({ ...filters, source: (e.target.value as LeadSource) || undefined, page: 1 })
        }
        options={sourceOptions}
      />
      <Select
        label="Sort"
        value={filters.sort ?? 'latest'}
        onChange={(e) =>
          onChange({ ...filters, sort: e.target.value as 'latest' | 'oldest', page: 1 })
        }
        options={sortOptions}
      />
    </div>
  );
}
