import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\StudentController::index
* @see app/Http/Controllers/StudentController.php:15
* @route '/students'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/students',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StudentController::index
* @see app/Http/Controllers/StudentController.php:15
* @route '/students'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StudentController::index
* @see app/Http/Controllers/StudentController.php:15
* @route '/students'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StudentController::index
* @see app/Http/Controllers/StudentController.php:15
* @route '/students'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StudentController::index
* @see app/Http/Controllers/StudentController.php:15
* @route '/students'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StudentController::index
* @see app/Http/Controllers/StudentController.php:15
* @route '/students'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StudentController::index
* @see app/Http/Controllers/StudentController.php:15
* @route '/students'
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
* @see \App\Http\Controllers\StudentController::qrPass
* @see app/Http/Controllers/StudentController.php:23
* @route '/students/{student}/qr-pass'
*/
export const qrPass = (args: { student: number | { id: number } } | [student: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: qrPass.url(args, options),
    method: 'get',
})

qrPass.definition = {
    methods: ["get","head"],
    url: '/students/{student}/qr-pass',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StudentController::qrPass
* @see app/Http/Controllers/StudentController.php:23
* @route '/students/{student}/qr-pass'
*/
qrPass.url = (args: { student: number | { id: number } } | [student: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { student: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { student: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            student: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        student: typeof args.student === 'object'
        ? args.student.id
        : args.student,
    }

    return qrPass.definition.url
            .replace('{student}', parsedArgs.student.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\StudentController::qrPass
* @see app/Http/Controllers/StudentController.php:23
* @route '/students/{student}/qr-pass'
*/
qrPass.get = (args: { student: number | { id: number } } | [student: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: qrPass.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StudentController::qrPass
* @see app/Http/Controllers/StudentController.php:23
* @route '/students/{student}/qr-pass'
*/
qrPass.head = (args: { student: number | { id: number } } | [student: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: qrPass.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\StudentController::qrPass
* @see app/Http/Controllers/StudentController.php:23
* @route '/students/{student}/qr-pass'
*/
const qrPassForm = (args: { student: number | { id: number } } | [student: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: qrPass.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StudentController::qrPass
* @see app/Http/Controllers/StudentController.php:23
* @route '/students/{student}/qr-pass'
*/
qrPassForm.get = (args: { student: number | { id: number } } | [student: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: qrPass.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\StudentController::qrPass
* @see app/Http/Controllers/StudentController.php:23
* @route '/students/{student}/qr-pass'
*/
qrPassForm.head = (args: { student: number | { id: number } } | [student: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: qrPass.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

qrPass.form = qrPassForm

const students = {
    index: Object.assign(index, index),
    qrPass: Object.assign(qrPass, qrPass),
}

export default students