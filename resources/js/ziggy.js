import { Ziggy } from './ziggy.generated';

export { Ziggy };

export function route(name, params = {}, absolute = false) {
    return window.route(name, params, absolute, Ziggy);
}
