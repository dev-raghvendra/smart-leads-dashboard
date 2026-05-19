import { useState, type FormEvent } from 'react';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import type { Lead, LeadSource, LeadStatus } from '@/types';

const statusOptions: { value: LeadStatus; label: string }[] = [
  { value: 'New', label: 'New' },
  { value: 'Contacted', label: 'Contacted' },
  { value: 'Qualified', label: 'Qualified' },
  { value: 'Lost', label: 'Lost' },
];

const sourceOptions: { value: LeadSource; label: string }[] = [
  { value: 'Website', label: 'Website' },
  { value: 'Instagram', label: 'Instagram' },
  { value: 'Referral', label: 'Referral' },
];

interface LeadFormProps {
  initial?: Partial<Lead>;
  onSubmit: (data: {
    name: string;
    email: string;
    status: LeadStatus;
    source: LeadSource;
  }) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}

export function LeadForm({ initial, onSubmit, onCancel, isLoading }: LeadFormProps) {
  const [name, setName] = useState(initial?.name ?? '');
  const [email, setEmail] = useState(initial?.email ?? '');
  const [status, setStatus] = useState<LeadStatus>(initial?.status ?? 'New');
  const [source, setSource] = useState<LeadSource>(initial?.source ?? 'Website');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Name is required';
    if (!email.trim()) next.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Invalid email format';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    await onSubmit({ name: name.trim(), email: email.trim(), status, source });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} error={errors.name} />
      <Input
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={errors.email}
      />
      <Select
        label="Status"
        value={status}
        onChange={(e) => setStatus(e.target.value as LeadStatus)}
        options={statusOptions}
      />
      <Select
        label="Source"
        value={source}
        onChange={(e) => setSource(e.target.value as LeadSource)}
        options={sourceOptions}
      />
      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" isLoading={isLoading}>
          {initial?._id ? 'Update Lead' : 'Create Lead'}
        </Button>
      </div>
    </form>
  );
}
