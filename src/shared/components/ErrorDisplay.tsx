import React from 'react';
import {EmptyState} from '@shared/components/EmptyState';
import type {ErrorDisplayProps} from '@shared/components/ErrorDisplay.types';
import {MESSAGES} from '@shared/constants';

export function ErrorDisplay({message, onRetry}: ErrorDisplayProps) {
  return (
    <EmptyState
      icon="⚠️"
      title={MESSAGES.ERROR_TITLE}
      message={message}
      actionLabel={onRetry ? MESSAGES.RETRY : undefined}
      onAction={onRetry}
      accessibilityRole="alert"
    />
  );
}
