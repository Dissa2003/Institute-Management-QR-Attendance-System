import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\StudentPortalController::__invoke
* @see app/Http/Controllers/StudentPortalController.php:16
* @route '/portal'
*/
const StudentPortalController = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: StudentPortalController.url(options),
    method: 'get',
})

StudentPortalController.definition = {
    methods: ["get","head"],
    url: '/portal',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StudentPortalController::__invoke
* @see app/Http/Controllers/StudentPortalController.php:16
* @route '/portal'
*/
StudentPortalController.url = (options?: RouteQueryOptions) => {
    return StudentPortalController.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StudentPortalController::__invoke
* @see app/Http/Controllers/StudentPortalController.php:16
* @route '/portal'
*/
StudentPortalController.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: StudentPortalController.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StudentPortalController::__invoke
* @see app/Http/Controllers/StudentPortalController.php:16
* @route '/portal'
*/
StudentPortalController.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: StudentPortalController.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StudentPortalController::__invoke
* @see app/Http/Controllers/StudentPortalController.php:16
* @route '/portal'
*/
const StudentPortalControllerForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: StudentPortalController.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StudentPortalController::__invoke
* @see app/Http/Controllers/StudentPortalController.php:16
* @route '/portal'
*/
StudentPortalControllerForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: StudentPortalController.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StudentPortalController::__invoke
* @see app/Http/Controllers/StudentPortalController.php:16
* @route '/portal'
*/
StudentPortalControllerForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: StudentPortalController.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

StudentPortalController.form = StudentPortalControllerForm

export default StudentPortalController