import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\ClassSessionController::index
* @see app/Http/Controllers/ClassSessionController.php:16
* @route '/my-classes'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/my-classes',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ClassSessionController::index
* @see app/Http/Controllers/ClassSessionController.php:16
* @route '/my-classes'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ClassSessionController::index
* @see app/Http/Controllers/ClassSessionController.php:16
* @route '/my-classes'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ClassSessionController::index
* @see app/Http/Controllers/ClassSessionController.php:16
* @route '/my-classes'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\ClassSessionController::index
* @see app/Http/Controllers/ClassSessionController.php:16
* @route '/my-classes'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ClassSessionController::index
* @see app/Http/Controllers/ClassSessionController.php:16
* @route '/my-classes'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ClassSessionController::index
* @see app/Http/Controllers/ClassSessionController.php:16
* @route '/my-classes'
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

const sessions = {
    index: Object.assign(index, index),
}

export default sessions