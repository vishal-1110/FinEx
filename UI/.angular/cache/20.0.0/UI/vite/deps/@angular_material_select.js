import {
  MAT_SELECT_CONFIG,
  MAT_SELECT_SCROLL_STRATEGY,
  MAT_SELECT_SCROLL_STRATEGY_PROVIDER,
  MAT_SELECT_SCROLL_STRATEGY_PROVIDER_FACTORY,
  MAT_SELECT_TRIGGER,
  MatSelect,
  MatSelectChange,
  MatSelectModule,
  MatSelectTrigger
} from "./chunk-Q52HIWM3.js";
import "./chunk-2JHQFMOR.js";
import "./chunk-WZ2E5WL7.js";
import "./chunk-JKRSZR5T.js";
import "./chunk-5AZYHFXN.js";
import "./chunk-NGO7QAFW.js";
import "./chunk-ZC4TS3O2.js";
import {
  MatOptgroup,
  MatOption
} from "./chunk-S77HR35W.js";
import "./chunk-QSGVTMDU.js";
import "./chunk-GUSKIXSO.js";
import {
  MatError,
  MatFormField,
  MatHint,
  MatLabel,
  MatPrefix,
  MatSuffix
} from "./chunk-2I6DB562.js";
import "./chunk-QFVJ6SSV.js";
import "./chunk-LQSVHCCA.js";
import "./chunk-H4LXW3PU.js";
import "./chunk-QM73JKIM.js";
import "./chunk-I4FTMHTL.js";
import "./chunk-42V3CD3K.js";
import "./chunk-ME6T2RWV.js";
import "./chunk-QCETVJKM.js";
import "./chunk-GWE4MCPP.js";
import "./chunk-VUVMJSRB.js";
import "./chunk-SBJ6R4N6.js";
import "./chunk-EOFW2REK.js";
import "./chunk-4Z7NUMJO.js";
import "./chunk-UCIRC763.js";
import "./chunk-4MI46DHG.js";
import "./chunk-2W4SH6JW.js";
import "./chunk-CJFHSJ5M.js";
import "./chunk-E4AWZEU3.js";
import "./chunk-PSX7AJZG.js";
import "./chunk-VXJV5P3I.js";

// node_modules/@angular/material/fesm2022/select.mjs
var matSelectAnimations = {
  // Represents
  // trigger('transformPanel', [
  //   state(
  //     'void',
  //     style({
  //       opacity: 0,
  //       transform: 'scale(1, 0.8)',
  //     }),
  //   ),
  //   transition(
  //     'void => showing',
  //     animate(
  //       '120ms cubic-bezier(0, 0, 0.2, 1)',
  //       style({
  //         opacity: 1,
  //         transform: 'scale(1, 1)',
  //       }),
  //     ),
  //   ),
  //   transition('* => void', animate('100ms linear', style({opacity: 0}))),
  // ])
  /** This animation transforms the select's overlay panel on and off the page. */
  transformPanel: {
    type: 7,
    name: "transformPanel",
    definitions: [
      {
        type: 0,
        name: "void",
        styles: {
          type: 6,
          styles: { opacity: 0, transform: "scale(1, 0.8)" },
          offset: null
        }
      },
      {
        type: 1,
        expr: "void => showing",
        animation: {
          type: 4,
          styles: {
            type: 6,
            styles: { opacity: 1, transform: "scale(1, 1)" },
            offset: null
          },
          timings: "120ms cubic-bezier(0, 0, 0.2, 1)"
        },
        options: null
      },
      {
        type: 1,
        expr: "* => void",
        animation: {
          type: 4,
          styles: { type: 6, styles: { opacity: 0 }, offset: null },
          timings: "100ms linear"
        },
        options: null
      }
    ],
    options: {}
  }
};
export {
  MAT_SELECT_CONFIG,
  MAT_SELECT_SCROLL_STRATEGY,
  MAT_SELECT_SCROLL_STRATEGY_PROVIDER,
  MAT_SELECT_SCROLL_STRATEGY_PROVIDER_FACTORY,
  MAT_SELECT_TRIGGER,
  MatError,
  MatFormField,
  MatHint,
  MatLabel,
  MatOptgroup,
  MatOption,
  MatPrefix,
  MatSelect,
  MatSelectChange,
  MatSelectModule,
  MatSelectTrigger,
  MatSuffix,
  matSelectAnimations
};
//# sourceMappingURL=@angular_material_select.js.map
