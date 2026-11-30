import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\GenerateMonthlyInvoicesController::__invoke
* @see app/Http/Controllers/GenerateMonthlyInvoicesController.php:14
* @route '/billing/invoices/generate'
*/
const GenerateMonthlyInvoicesController = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: GenerateMonthlyInvoicesController.url(options),
    method: 'post',
})

GenerateMonthlyInvoicesController.definition = {
    methods: ["post"],
    url: '/billing/invoices/generate',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\GenerateMonthlyInvoicesController::__invoke
* @see app/Http/Controllers/GenerateMonthlyInvoicesController.php:14
* @route '/billing/invoices/generate'
*/
GenerateMonthlyInvoicesController.url = (options?: RouteQueryOptions) => {
    return GenerateMonthlyInvoicesController.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\GenerateMonthlyInvoicesController::__invoke
* @see app/Http/Controllers/GenerateMonthlyInvoicesController.php:14
* @route '/billing/invoices/generate'
*/
GenerateMonthlyInvoicesController.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: GenerateMonthlyInvoicesController.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\GenerateMonthlyInvoicesController::__invoke
* @see app/Http/Controllers/GenerateMonthlyInvoicesController.php:14
* @route '/billing/invoices/generate'
*/
const GenerateMonthlyInvoicesControllerForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: GenerateMonthlyInvoicesController.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\GenerateMonthlyInvoicesController::__invoke
* @see app/Http/Controllers/GenerateMonthlyInvoicesController.php:14
* @route '/billing/invoices/generate'
*/
GenerateMonthlyInvoicesControllerForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: GenerateMonthlyInvoicesController.url(options),
    method: 'post',
})

GenerateMonthlyInvoicesController.form = GenerateMonthlyInvoicesControllerForm

export default GenerateMonthlyInvoicesController