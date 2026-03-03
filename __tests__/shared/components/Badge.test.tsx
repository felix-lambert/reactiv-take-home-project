import React from 'react';
import {render} from '@testing-library/react-native';
import {Badge} from '@shared/components/Badge';

describe('Badge', () => {
  it('renders nothing when count is 0', () => {
    const {toJSON} = render(<Badge count={0} />);
    expect(toJSON()).toBeNull();
  });

  it('renders nothing when count is negative', () => {
    const {toJSON} = render(<Badge count={-1} />);
    expect(toJSON()).toBeNull();
  });

  it('renders count when positive', () => {
    const {getByText} = render(<Badge count={3} />);
    expect(getByText('3')).toBeTruthy();
  });

  it('displays 99+ for counts over 99', () => {
    const {getByText} = render(<Badge count={150} />);
    expect(getByText('99+')).toBeTruthy();
  });
});
