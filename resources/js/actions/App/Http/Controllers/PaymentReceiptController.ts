import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\PaymentReceiptController::__invoke
* @see app/Http/Controllers/PaymentReceiptController.php:14
* @route '/payments/{payment}/receipt'
*/
const PaymentReceiptController = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: PaymentReceiptController.url(args, options),
    method: 'get',
})

PaymentReceiptController.definition = {
    methods: ["get","head"],
    url: '/payments/{payment}/receipt',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PaymentReceiptController::__invoke
* @see app/Http/Controllers/PaymentReceiptController.php:14
* @route '/payments/{payment}/receipt'
*/
PaymentReceiptController.url = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { payment: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { payment: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            payment: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        payment: typeof args.payment === 'object'
        ? args.payment.id
        : args.payment,
    }

    return PaymentReceiptController.definition.url
            .replace('{payment}', parsedArgs.payment.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PaymentReceiptController::__invoke
* @see app/Http/Controllers/PaymentReceiptController.php:14
* @route '/payments/{payment}/receipt'
*/
PaymentReceiptController.get = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: PaymentReceiptController.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PaymentReceiptController::__invoke
* @see app/Http/Controllers/PaymentReceiptController.php:14
* @route '/payments/{payment}/receipt'
*/
PaymentReceiptController.head = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: PaymentReceiptController.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\PaymentReceiptController::__invoke
* @see app/Http/Controllers/PaymentReceiptController.php:14
* @route '/payments/{payment}/receipt'
*/
const PaymentReceiptControllerForm = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: PaymentReceiptController.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PaymentReceiptController::__invoke
* @see app/Http/Controllers/PaymentReceiptController.php:14
* @route '/payments/{payment}/receipt'
*/
PaymentReceiptControllerForm.get = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: PaymentReceiptController.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\PaymentReceiptController::__invoke
* @see app/Http/Controllers/PaymentReceiptController.php:14
* @route '/payments/{payment}/receipt'
*/
PaymentReceiptControllerForm.head = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: PaymentReceiptController.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

PaymentReceiptController.form = PaymentReceiptControllerForm

export default PaymentReceiptController