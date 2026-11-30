import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\TeacherLedgerController::__invoke
* @see app/Http/Controllers/TeacherLedgerController.php:18
* @route '/teacher/ledger'
*/
const TeacherLedgerController = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: TeacherLedgerController.url(options),
    method: 'get',
})

TeacherLedgerController.definition = {
    methods: ["get","head"],
    url: '/teacher/ledger',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\TeacherLedgerController::__invoke
* @see app/Http/Controllers/TeacherLedgerController.php:18
* @route '/teacher/ledger'
*/
TeacherLedgerController.url = (options?: RouteQueryOptions) => {
    return TeacherLedgerController.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\TeacherLedgerController::__invoke
* @see app/Http/Controllers/TeacherLedgerController.php:18
* @route '/teacher/ledger'
*/
TeacherLedgerController.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: TeacherLedgerController.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\TeacherLedgerController::__invoke
* @see app/Http/Controllers/TeacherLedgerController.php:18
* @route '/teacher/ledger'
*/
TeacherLedgerController.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: TeacherLedgerController.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\TeacherLedgerController::__invoke
* @see app/Http/Controllers/TeacherLedgerController.php:18
* @route '/teacher/ledger'
*/
const TeacherLedgerControllerForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: TeacherLedgerController.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\TeacherLedgerController::__invoke
* @see app/Http/Controllers/TeacherLedgerController.php:18
* @route '/teacher/ledger'
*/
TeacherLedgerControllerForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: TeacherLedgerController.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\TeacherLedgerController::__invoke
* @see app/Http/Controllers/TeacherLedgerController.php:18
* @route '/teacher/ledger'
*/
TeacherLedgerControllerForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: TeacherLedgerController.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

TeacherLedgerController.form = TeacherLedgerControllerForm

export default TeacherLedgerController