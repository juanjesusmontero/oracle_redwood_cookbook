/* eslint-disable dot-notation */
// condition of the validation QuantityLimitRule
// (Create Noncatalog Request, Configure Validations > Edit > Use Advanced Expression > Code).
// Tested on our 26D test pod, 2026-12-13: warning under Quantity at 150, none at 1.
define([], () => {
  'use strict';

  /**
   * quantity over 100
   * @param {object} context
   * @return {boolean}
   */
  function runCondition(context) {
    const { $componentContext, $fields, $modules, $user } = context;

    const qty = $fields.purchaseRequisitionsLine.Quantity.$numberValue();
    return qty !== null && qty > 100;
  }

  return { runCondition };
});
