import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see \App\Http\Controllers\LiveScannerController::__invoke
* @see app/Http/Controllers/LiveScannerController.php:14
* @route '/scanner'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/scanner',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\LiveScannerController::__invoke
* @see app/Http/Controllers/LiveScannerController.php:14
* @route '/scanner'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\LiveScannerController::__invoke
* @see app/Http/Controllers/LiveScannerController.php:14
* @route '/scanner'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\LiveScannerController::__invoke
* @see app/Http/Controllers/LiveScannerController.php:14
* @route '/scanner'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\LiveScannerController::__invoke
* @see app/Http/Controllers/LiveScannerController.php:14
* @route '/scanner'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\LiveScannerController::__invoke
* @see app/Http/Controllers/LiveScannerController.php:14
* @route '/scanner'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\LiveScannerController::__invoke
* @see app/Http/Controllers/LiveScannerController.php:14
* @route '/scanner'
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

const scanner = {
    index: Object.assign(index, index),
}

export default scanner