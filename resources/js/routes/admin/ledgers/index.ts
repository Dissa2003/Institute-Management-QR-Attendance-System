import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\AdminLedgerController::__invoke
* @see app/Http/Controllers/AdminLedgerController.php:15
* @route '/admin/ledgers'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/ledgers',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AdminLedgerController::__invoke
* @see app/Http/Controllers/AdminLedgerController.php:15
* @route '/admin/ledgers'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AdminLedgerController::__invoke
* @see app/Http/Controllers/AdminLedgerController.php:15
* @route '/admin/ledgers'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AdminLedgerController::__invoke
* @see app/Http/Controllers/AdminLedgerController.php:15
* @route '/admin/ledgers'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\AdminLedgerController::__invoke
* @see app/Http/Controllers/AdminLedgerController.php:15
* @route '/admin/ledgers'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AdminLedgerController::__invoke
* @see app/Http/Controllers/AdminLedgerController.php:15
* @route '/admin/ledgers'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AdminLedgerController::__invoke
* @see app/Http/Controllers/AdminLedgerController.php:15
* @route '/admin/ledgers'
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

const ledgers = {
    index: Object.assign(index, index),
}

export default ledgers