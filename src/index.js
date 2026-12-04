/**
 * Defines the Aurelia plugin entry point.
 * @module
 * @category public
 */

import { PLATFORM } from 'aurelia-pal';
import { validationMessages } from 'aurelia-validation';

import { frenchValidationMessages } from './core/validation-messages';

export { ToastService } from './core/toast-service/toast-service';
export { LockService } from './core/lock-service/lock-service';
export { DialogService } from './core/dialog-service/dialog-service';
export { DialogController } from './core/dialog-service/dialog-controller';
export { AutoCompleteController } from './elements/auto-complete/auto-complete-controller';
export { Adresse } from './elements/auto-complete/adresse';
export { parseCalendarDate, toCalendarDate } from './core/functions';

/** @typedef {import('aurelia-framework').FrameworkConfiguration} FrameworkConfiguration */

/**
 * Configures the plugin.
 * @param {FrameworkConfiguration} aurelia aurelia framework
 */
function configure(aurelia) {
  Object.assign(validationMessages, frenchValidationMessages);

  aurelia.globalResources([
    PLATFORM.moduleName('./elements/auto-complete/auto-complete'),
    PLATFORM.moduleName('./elements/auto-complete/badges-auto-complete'),
    PLATFORM.moduleName('./elements/auto-complete/address-auto-complete'),

    PLATFORM.moduleName('./elements/select/simple-select'),
    PLATFORM.moduleName('./elements/select/filterable-select'),
    PLATFORM.moduleName('./elements/select/badges-select'),

    PLATFORM.moduleName('./elements/simple-table/simple-table'),
    PLATFORM.moduleName('./elements/simple-table/column'),

    PLATFORM.moduleName('./elements/als-dropdown/als-dropdown'),
    PLATFORM.moduleName('./elements/als-footer/als-footer'),
    PLATFORM.moduleName('./elements/als-gtag/als-gtag'),
    PLATFORM.moduleName('./elements/als-side-menu/als-side-menu'),
    PLATFORM.moduleName('./elements/als-user-menu/als-user-menu'),

    PLATFORM.moduleName('./elements/breadcrumbs/breadcrumbs'),
    PLATFORM.moduleName('./elements/environment-ribbon/environment-ribbon'),
    PLATFORM.moduleName('./elements/loading-indicator/loading-indicator'),
    PLATFORM.moduleName('./elements/lock/lock'),
    PLATFORM.moduleName('./elements/input-datepicker/input-datepicker'),

    PLATFORM.moduleName('./elements/forms/als-field/als-field'),
    PLATFORM.moduleName('./elements/forms/als-password-toggle/als-password-toggle'),
    PLATFORM.moduleName('./elements/forms/als-input-number/als-input-number'),
    PLATFORM.moduleName('./elements/forms/als-input-text/als-input-text'),
    PLATFORM.moduleName('./elements/forms/als-multi-select/als-multi-select'),
    PLATFORM.moduleName('./elements/forms/als-input-password/als-input-password'),
    PLATFORM.moduleName('./elements/forms/als-select/als-select'),
    PLATFORM.moduleName('./elements/forms/als-datepicker/als-datepicker'),

    PLATFORM.moduleName('./layouts/als-pre-login/als-pre-login'),

    PLATFORM.moduleName('./attributes/input-filter'),
    PLATFORM.moduleName('./attributes/input-mask'),
    PLATFORM.moduleName('./attributes/no-submit'),

    PLATFORM.moduleName('./value-converters/clean-input-mask'),
    PLATFORM.moduleName('./value-converters/date-format'),
    PLATFORM.moduleName('./value-converters/form-input-number-format'),
    PLATFORM.moduleName('./value-converters/number-format')
  ]);
}

export { configure };
