import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\ClassSessionController::index
* @see app/Http/Controllers/ClassSessionController.php:16
* @route '/sessions'
*/
const index21ef1e5e5c46d390ebe587629f10e63a = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index21ef1e5e5c46d390ebe587629f10e63a.url(options),
    method: 'get',
})

index21ef1e5e5c46d390ebe587629f10e63a.definition = {
    methods: ["get","head"],
    url: '/sessions',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ClassSessionController::index
* @see app/Http/Controllers/ClassSessionController.php:16
* @route '/sessions'
*/
index21ef1e5e5c46d390ebe587629f10e63a.url = (options?: RouteQueryOptions) => {
    return index21ef1e5e5c46d390ebe587629f10e63a.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ClassSessionController::index
* @see app/Http/Controllers/ClassSessionController.php:16
* @route '/sessions'
*/
index21ef1e5e5c46d390ebe587629f10e63a.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index21ef1e5e5c46d390ebe587629f10e63a.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ClassSessionController::index
* @see app/Http/Controllers/ClassSessionController.php:16
* @route '/sessions'
*/
index21ef1e5e5c46d390ebe587629f10e63a.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index21ef1e5e5c46d390ebe587629f10e63a.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\ClassSessionController::index
* @see app/Http/Controllers/ClassSessionController.php:16
* @route '/sessions'
*/
const index21ef1e5e5c46d390ebe587629f10e63aForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index21ef1e5e5c46d390ebe587629f10e63a.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ClassSessionController::index
* @see app/Http/Controllers/ClassSessionController.php:16
* @route '/sessions'
*/
index21ef1e5e5c46d390ebe587629f10e63aForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index21ef1e5e5c46d390ebe587629f10e63a.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ClassSessionController::index
* @see app/Http/Controllers/ClassSessionController.php:16
* @route '/sessions'
*/
index21ef1e5e5c46d390ebe587629f10e63aForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index21ef1e5e5c46d390ebe587629f10e63a.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

index21ef1e5e5c46d390ebe587629f10e63a.form = index21ef1e5e5c46d390ebe587629f10e63aForm
/**
* @see \App\Http\Controllers\ClassSessionController::index
* @see app/Http/Controllers/ClassSessionController.php:16
* @route '/my-classes'
*/
const index167f5e89a132340f313ff53cc7379aef = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index167f5e89a132340f313ff53cc7379aef.url(options),
    method: 'get',
})

index167f5e89a132340f313ff53cc7379aef.definition = {
    methods: ["get","head"],
    url: '/my-classes',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ClassSessionController::index
* @see app/Http/Controllers/ClassSessionController.php:16
* @route '/my-classes'
*/
index167f5e89a132340f313ff53cc7379aef.url = (options?: RouteQueryOptions) => {
    return index167f5e89a132340f313ff53cc7379aef.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ClassSessionController::index
* @see app/Http/Controllers/ClassSessionController.php:16
* @route '/my-classes'
*/
index167f5e89a132340f313ff53cc7379aef.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index167f5e89a132340f313ff53cc7379aef.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ClassSessionController::index
* @see app/Http/Controllers/ClassSessionController.php:16
* @route '/my-classes'
*/
index167f5e89a132340f313ff53cc7379aef.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index167f5e89a132340f313ff53cc7379aef.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\ClassSessionController::index
* @see app/Http/Controllers/ClassSessionController.php:16
* @route '/my-classes'
*/
const index167f5e89a132340f313ff53cc7379aefForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index167f5e89a132340f313ff53cc7379aef.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ClassSessionController::index
* @see app/Http/Controllers/ClassSessionController.php:16
* @route '/my-classes'
*/
index167f5e89a132340f313ff53cc7379aefForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index167f5e89a132340f313ff53cc7379aef.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ClassSessionController::index
* @see app/Http/Controllers/ClassSessionController.php:16
* @route '/my-classes'
*/
index167f5e89a132340f313ff53cc7379aefForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index167f5e89a132340f313ff53cc7379aef.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

index167f5e89a132340f313ff53cc7379aef.form = index167f5e89a132340f313ff53cc7379aefForm

/**
* Multiple routes resolve to \App\Http\Controllers\ClassSessionController::index, so this export is a
* dictionary keyed by URI rather than a callable, with the verbs prefixed where two routes share a URI.
* Call a specific route with `index['<key>'](...)`, or import the route by name from your
* generated `routes/` directory.
*/
export const index = {
    '/sessions': index21ef1e5e5c46d390ebe587629f10e63a,
    '/my-classes': index167f5e89a132340f313ff53cc7379aef,
}

const ClassSessionController = { index }

export default ClassSessionController