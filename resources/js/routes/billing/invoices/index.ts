import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\BillingPageController::index
* @see app/Http/Controllers/BillingPageController.php:14
* @route '/billing/invoices'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/billing/invoices',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\BillingPageController::index
* @see app/Http/Controllers/BillingPageController.php:14
* @route '/billing/invoices'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\BillingPageController::index
* @see app/Http/Controllers/BillingPageController.php:14
* @route '/billing/invoices'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\BillingPageController::index
* @see app/Http/Controllers/BillingPageController.php:14
* @route '/billing/invoices'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\BillingPageController::index
* @see app/Http/Controllers/BillingPageController.php:14
* @route '/billing/invoices'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\BillingPageController::index
* @see app/Http/Controllers/BillingPageController.php:14
* @route '/billing/invoices'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\BillingPageController::index
* @see app/Http/Controllers/BillingPageController.php:14
* @route '/billing/invoices'
*/
indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

index.form = indexForm

/**
* @see \App\Http\Controllers\GenerateMonthlyInvoicesController::__invoke
* @see app/Http/Controllers/GenerateMonthlyInvoicesController.php:14
* @route '/billing/invoices/generate'
*/
export const generate = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: generate.url(options),
    method: 'post',
})

generate.definition = {
    methods: ["post"],
    url: '/billing/invoices/generate',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\GenerateMonthlyInvoicesController::__invoke
* @see app/Http/Controllers/GenerateMonthlyInvoicesController.php:14
* @route '/billing/invoices/generate'
*/
generate.url = (options?: RouteQueryOptions) => {
    return generate.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\GenerateMonthlyInvoicesController::__invoke
* @see app/Http/Controllers/GenerateMonthlyInvoicesController.php:14
* @route '/billing/invoices/generate'
*/
generate.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: generate.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\GenerateMonthlyInvoicesController::__invoke
* @see app/Http/Controllers/GenerateMonthlyInvoicesController.php:14
* @route '/billing/invoices/generate'
*/
const generateForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: generate.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\GenerateMonthlyInvoicesController::__invoke
* @see app/Http/Controllers/GenerateMonthlyInvoicesController.php:14
* @route '/billing/invoices/generate'
*/
generateForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: generate.url(options),
    method: 'post',
})

generate.form = generateForm

const invoices = {
    index: Object.assign(index, index),
    generate: Object.assign(generate, generate),
}

export default invoices