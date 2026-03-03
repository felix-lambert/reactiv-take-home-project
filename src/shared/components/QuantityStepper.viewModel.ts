import type {QuantityStepperViewModel} from '@shared/components/QuantityStepper.viewModel.types';
import {LABELS} from '@shared/constants';

export function createQuantityStepperViewModel(
  quantity: number,
  minQuantity: number,
): QuantityStepperViewModel {
  const canDecrement = quantity > minQuantity;

  const decrementLabel = quantity === 1 ? LABELS.REMOVE_ITEM : LABELS.DECREASE_QUANTITY;

  return {canDecrement, decrementLabel};
}
