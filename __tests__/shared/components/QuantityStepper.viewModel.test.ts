import {createQuantityStepperViewModel} from '@shared/components/QuantityStepper.viewModel';

describe('createQuantityStepperViewModel', () => {
  it('allows decrement when above min', () => {
    const vm = createQuantityStepperViewModel(3, 0);
    expect(vm.canDecrement).toBe(true);
    expect(vm.decrementLabel).toBe('Decrease quantity');
  });

  it('disables decrement at min quantity', () => {
    const vm = createQuantityStepperViewModel(0, 0);
    expect(vm.canDecrement).toBe(false);
  });

  it('shows remove label when quantity is 1', () => {
    const vm = createQuantityStepperViewModel(1, 0);
    expect(vm.canDecrement).toBe(true);
    expect(vm.decrementLabel).toBe('Remove item');
  });
});
