import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import {EmptyState} from '@shared/components/EmptyState';

describe('EmptyState', () => {
  it('renders title and message', () => {
    const {getByText} = render(
      <EmptyState icon="🛒" title="Empty Cart" message="Nothing here yet." />,
    );

    expect(getByText('Empty Cart')).toBeTruthy();
    expect(getByText('Nothing here yet.')).toBeTruthy();
  });

  it('renders action button when provided', () => {
    const onAction = jest.fn();
    const {getByText} = render(
      <EmptyState
        icon="🛒"
        title="Empty"
        message="Nothing here."
        actionLabel="Go Shopping"
        onAction={onAction}
      />,
    );

    const button = getByText('Go Shopping');
    expect(button).toBeTruthy();
    fireEvent.press(button);
    expect(onAction).toHaveBeenCalledTimes(1);
  });

  it('does not render button when no action provided', () => {
    const {queryByText} = render(
      <EmptyState icon="🛒" title="Empty" message="Nothing here." />,
    );

    expect(queryByText('Go Shopping')).toBeNull();
  });
});
