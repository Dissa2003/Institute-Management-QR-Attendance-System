import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\AdminLedgerController::__invoke
* @see app/Http/Controllers/AdminLedgerController.php:15
* @route '/admin/ledgers'
*/
const AdminLedgerController = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: AdminLedgerController.url(options),
    method: 'get',
})

AdminLedgerController.definition = {
    methods: ["get","head"],
    url: '/admin/ledgers',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AdminLedgerController::__invoke
* @see app/Http/Controllers/AdminLedgerController.php:15
* @route '/admin/ledgers'
*/
AdminLedgerController.url = (options?: RouteQueryOptions) => {
    return AdminLedgerController.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminLedgerController::__invoke
* @see app/Http/Controllers/AdminLedgerController.php:15
* @route '/admin/ledgers'
*/
AdminLedgerController.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: AdminLedgerController.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AdminLedgerController::__invoke
* @see app/Http/Controllers/AdminLedgerController.php:15
* @route '/admin/ledgers'
*/
AdminLedgerController.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: AdminLedgerController.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\AdminLedgerController::__invoke
* @see app/Http/Controllers/AdminLedgerController.php:15
* @route '/admin/ledgers'
*/
const AdminLedgerControllerForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: AdminLedgerController.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AdminLedgerController::__invoke
* @see app/Http/Controllers/AdminLedgerController.php:15
* @route '/admin/ledgers'
*/
AdminLedgerControllerForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: AdminLedgerController.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AdminLedgerController::__invoke
* @see app/Http/Controllers/AdminLedgerController.php:15
* @route '/admin/ledgers'
*/
AdminLedgerControllerForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: AdminLedgerController.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

AdminLedgerController.form = AdminLedgerControllerForm

export default AdminLedgerController