// Your own App UI "My suppliers" (x-my-suppliers)
// Tested in Preview on the 26D pod, 2026-12-13. Never published.
// <ext> = your extension id, as VB Studio writes it (on our pod: site_prc_extension_1).

// ---------------------------------------------------------------
// 1. countSuppliersChain.js  (runs on click of "Count suppliers")
// ---------------------------------------------------------------
define([
  'vb/action/actionChain',
  'vb/action/actions',
  'vb/action/actionUtils',
], (
  ActionChain,
  Actions,
  ActionUtils
) => {
  'use strict';

  class countSuppliersChain extends ActionChain {

    /**
     * Asks Fusion how many suppliers there are and shows the number.
     * @param {Object} context
     */
    async run(context) {
      const { $page, $flow, $application, $constants, $variables } = context;

      // 1. Read one row only, but ask for the total count.
      const response = await Actions.callRest(context, {
        endpoint: '<ext>:suppliers/getFscmRestApiResources11_13_18_05Suppliers',
        uriParams: {
          limit: 1,
          totalResults: true,
          onlyData: true,
        },
      });

      // 2. If the call failed, say so and stop.
      if (!response.ok) {
        await Actions.fireNotificationEvent(context, {
          summary: 'Could not count suppliers (status ' + response.status + ')',
          type: 'error',
          displayMode: 'transient',
        });
        return;
      }

      // 3. Show the total.
      await Actions.fireNotificationEvent(context, {
        summary: 'There are ' + response.body.totalResults + ' suppliers.',
        type: 'info',
        displayMode: 'transient',
      });
    }
  }

  return countSuppliersChain;
});

// ---------------------------------------------------------------
// 2. setOpenedAtChain.js  (runs on vbEnter, when the page opens)
// ---------------------------------------------------------------
define([
  'vb/action/actionChain',
  'vb/action/actions',
  'vb/action/actionUtils',
], (
  ActionChain,
  Actions,
  ActionUtils
) => {
  'use strict';

  class setOpenedAtChain extends ActionChain {

    /**
     * Runs once when the page opens (vbEnter). Saves the time.
     * @param {Object} context
     */
    async run(context) {
      const { $page, $flow, $application, $constants, $variables } = context;

      $variables.openedAt = new Date().toLocaleTimeString();
    }
  }

  return setOpenedAtChain;
});

/* ---------------------------------------------------------------
3. main-start-page.json (excerpt)

  "variables": {
    "openedAt": { "type": "string" },
    ...
  },
  "eventListeners": {
    "vbEnter":               { "chains": [ { "chain": "setOpenedAtChain" } ] },
    "countSuppliersClicked": { "chains": [ { "chain": "countSuppliersChain" } ] },
    ...
  }

4. main-start-page.html (excerpt)

<div class="oj-flex">
  <h1 class="oj-flex-item oj-sm-12 oj-md-12">My suppliers</h1>
  <p class="oj-flex-item oj-sm-12 oj-md-12">Page opened at
    <oj-bind-text value="[[ $variables.openedAt ]]"></oj-bind-text></p>
</div>
<div class="oj-flex">
  <oj-toolbar chroming="solid" class="oj-flex-item oj-sm-12 oj-md-12">
    <oj-button label="Details" ...></oj-button>   (made by Add Detail Page)
    <oj-button label="Count suppliers"
      on-oj-action="[[$listeners.countSuppliersClicked]]"></oj-button>
  </oj-toolbar>
</div>
<div class="oj-flex">
  <oj-table ... columns='[{"headerText":"Supplier","field":"Supplier"},
    {"headerText":"Supplier Number","field":"SupplierNumber"},
    {"headerText":"Type","field":"SupplierType"},
    {"headerText":"Status","field":"Status"}]'>   (made by Add Data)
  </oj-table>
</div>
--------------------------------------------------------------- */
