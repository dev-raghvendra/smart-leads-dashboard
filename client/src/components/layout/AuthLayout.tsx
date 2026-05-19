import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { IconLogo } from '@/components/ui/icons';

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}

export function AuthLayout({ title, subtitle, children, footer }: AuthLayoutProps) {
  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      <div className="hidden w-1/2 flex-col justify-between bg-gradient-to-br from-primary-600 via-primary-700 to-violet-800 p-12 text-white lg:flex">
        <Link to="/" className="flex items-center gap-2 text-white/90 hover:text-white">
          <IconLogo className="h-8 w-8" />
          <span className="text-lg font-semibold">Smart Leads</span>
        </Link>
        <div>
          <h2 className="text-3xl font-bold leading-tight text-balance">
            Manage leads smarter, close deals faster
          </h2>
          <p className="mt-4 max-w-md text-primary-100">
            Track prospects, filter pipelines, and export insights — all in one dashboard built for
            sales teams.
          </p>
        </div>
        <p className="text-sm text-primary-200">© Smart Leads Dashboard</p>
      </div>
      <div className="flex w-full flex-col justify-center px-4 py-12 sm:px-8 lg:w-1/2 lg:px-16">
        <div className="mx-auto w-full max-w-md animate-slide-up">
          <div className="mb-8 lg:hidden">
            <Link to="/" className="flex items-center gap-2 text-primary-600 dark:text-primary-400">
              <IconLogo className="h-7 w-7" />
              <span className="font-semibold">Smart Leads</span>
            </Link>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">{title}</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
          <div className="mt-8">{children}</div>
          <div className="mt-6">{footer}</div>
        </div>
      </div>
    </div>
  );
}
