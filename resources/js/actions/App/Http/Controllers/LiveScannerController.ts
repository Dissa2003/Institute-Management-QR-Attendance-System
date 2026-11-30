import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\LiveScannerController::__invoke
* @see app/Http/Controllers/LiveScannerController.php:14
* @route '/scanner'
*/
const LiveScannerController = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: LiveScannerController.url(options),
    method: 'get',
})

LiveScannerController.definition = {
    methods: ["get","head"],
    url: '/scanner',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\LiveScannerController::__invoke
* @see app/Http/Controllers/LiveScannerController.php:14
* @route '/scanner'
*/
LiveScannerController.url = (options?: RouteQueryOptions) => {
    return LiveScannerController.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\LiveScannerController::__invoke
* @see app/Http/Controllers/LiveScannerController.php:14
* @route '/scanner'
*/
LiveScannerController.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: LiveScannerController.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\LiveScannerController::__invoke
* @see app/Http/Controllers/LiveScannerController.php:14
* @route '/scanner'
*/
LiveScannerController.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: LiveScannerController.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\LiveScannerController::__invoke
* @see app/Http/Controllers/LiveScannerController.php:14
* @route '/scanner'
*/
const LiveScannerControllerForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: LiveScannerController.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\LiveScannerController::__invoke
* @see app/Http/Controllers/LiveScannerController.php:14
* @route '/scanner'
*/
LiveScannerControllerForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: LiveScannerController.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\LiveScannerController::__invoke
* @see app/Http/Controllers/LiveScannerController.php:14
* @route '/scanner'
*/
LiveScannerControllerForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: LiveScannerController.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

LiveScannerController.form = LiveScannerControllerForm

export default LiveScannerController