import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
import sessions from './sessions'
/**
* @see \App\Http\Controllers\TeacherLedgerController::__invoke
* @see app/Http/Controllers/TeacherLedgerController.php:18
* @route '/teacher/ledger'
*/
export const ledger = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ledger.url(options),
    method: 'get',
})

ledger.definition = {
    methods: ["get","head"],
    url: '/teacher/ledger',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\TeacherLedgerController::__invoke
* @see app/Http/Controllers/TeacherLedgerController.php:18
* @route '/teacher/ledger'
*/
ledger.url = (options?: RouteQueryOptions) => {
    return ledger.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\TeacherLedgerController::__invoke
* @see app/Http/Controllers/TeacherLedgerController.php:18
* @route '/teacher/ledger'
*/
ledger.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ledger.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\TeacherLedgerController::__invoke
* @see app/Http/Controllers/TeacherLedgerController.php:18
* @route '/teacher/ledger'
*/
ledger.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: ledger.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\TeacherLedgerController::__invoke
* @see app/Http/Controllers/TeacherLedgerController.php:18
* @route '/teacher/ledger'
*/
const ledgerForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: ledger.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\TeacherLedgerController::__invoke
* @see app/Http/Controllers/TeacherLedgerController.php:18
* @route '/teacher/ledger'
*/
ledgerForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: ledger.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\TeacherLedgerController::__invoke
* @see app/Http/Controllers/TeacherLedgerController.php:18
* @route '/teacher/ledger'
*/
ledgerForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: ledger.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

ledger.form = ledgerForm

const teacher = {
    ledger: Object.assign(ledger, ledger),
    sessions: Object.assign(sessions, sessions),
}

export default teacher