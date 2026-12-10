import { AlertTriangle, CheckCircle2, FileWarning, Info } from 'lucide-react';
import type { VerificationStatus } from '../../types/archive';

interface VerificationBadgeProps {
  status: VerificationStatus;
  label?: string;
}

export function VerificationBadge({ status, label }: VerificationBadgeProps) {
  switch (status) {
    case 'verified':
      return (
        <span className="badge badge--verified">
          <CheckCircle2 size={12} aria-hidden="true" />
          {label ?? 'Verified Record'}
        </span>
      );
    case 'board-supplemented':
      return (
        <span className="badge badge--olive">
          <Info size={12} aria-hidden="true" />
          {label ?? 'Board-Supplemented'}
        </span>
      );
    case 'partial':
      return (
        <span className="badge badge--partial">
          <AlertTriangle size={12} aria-hidden="true" />
          {label ?? 'Partial / Flagged'}
        </span>
      );
    case 'duplicated-source':
      return (
        <span className="badge badge--warning">
          <FileWarning size={12} aria-hidden="true" />
          {label ?? 'Duplicated Source Body'}
        </span>
      );
  }
}
