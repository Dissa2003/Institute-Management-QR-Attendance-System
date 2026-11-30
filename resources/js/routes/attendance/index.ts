import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\AttendanceScannerController::scan
* @see app/Http/Controllers/AttendanceScannerController.php:18
* @route '/attendance/scan'
*/
export const scan = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: scan.url(options),
    method: 'post',
})

scan.definition = {
    methods: ["post"],
    url: '/attendance/scan',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\AttendanceScannerController::scan
* @see app/Http/Controllers/AttendanceScannerController.php:18
* @route '/attendance/scan'
*/
scan.url = (options?: RouteQueryOptions) => {
    return scan.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AttendanceScannerController::scan
* @see app/Http/Controllers/AttendanceScannerController.php:18
* @route '/attendance/scan'
*/
scan.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: scan.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AttendanceScannerController::scan
* @see app/Http/Controllers/AttendanceScannerController.php:18
* @route '/attendance/scan'
*/
const scanForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: scan.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AttendanceScannerController::scan
* @see app/Http/Controllers/AttendanceScannerController.php:18
* @route '/attendance/scan'
*/
scanForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: scan.url(options),
    method: 'post',
})

scan.form = scanForm

/**
* @see \App\Http\Controllers\AttendanceScannerController::recentScans
* @see app/Http/Controllers/AttendanceScannerController.php:56
* @route '/attendance/sessions/{classSession}/recent-scans'
*/
export const recentScans = (args: { classSession: number | { id: number } } | [classSession: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: recentScans.url(args, options),
    method: 'get',
})

recentScans.definition = {
    methods: ["get","head"],
    url: '/attendance/sessions/{classSession}/recent-scans',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\AttendanceScannerController::recentScans
* @see app/Http/Controllers/AttendanceScannerController.php:56
* @route '/attendance/sessions/{classSession}/recent-scans'
*/
recentScans.url = (args: { classSession: number | { id: number } } | [classSession: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { classSession: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { classSession: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            classSession: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        classSession: typeof args.classSession === 'object'
        ? args.classSession.id
        : args.classSession,
    }

    return recentScans.definition.url
            .replace('{classSession}', parsedArgs.classSession.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\AttendanceScannerController::recentScans
* @see app/Http/Controllers/AttendanceScannerController.php:56
* @route '/attendance/sessions/{classSession}/recent-scans'
*/
recentScans.get = (args: { classSession: number | { id: number } } | [classSession: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: recentScans.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AttendanceScannerController::recentScans
* @see app/Http/Controllers/AttendanceScannerController.php:56
* @route '/attendance/sessions/{classSession}/recent-scans'
*/
recentScans.head = (args: { classSession: number | { id: number } } | [classSession: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: recentScans.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\AttendanceScannerController::recentScans
* @see app/Http/Controllers/AttendanceScannerController.php:56
* @route '/attendance/sessions/{classSession}/recent-scans'
*/
const recentScansForm = (args: { classSession: number | { id: number } } | [classSession: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: recentScans.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AttendanceScannerController::recentScans
* @see app/Http/Controllers/AttendanceScannerController.php:56
* @route '/attendance/sessions/{classSession}/recent-scans'
*/
recentScansForm.get = (args: { classSession: number | { id: number } } | [classSession: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: recentScans.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\AttendanceScannerController::recentScans
* @see app/Http/Controllers/AttendanceScannerController.php:56
* @route '/attendance/sessions/{classSession}/recent-scans'
*/
recentScansForm.head = (args: { classSession: number | { id: number } } | [classSession: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: recentScans.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

recentScans.form = recentScansForm

const attendance = {
    scan: Object.assign(scan, scan),
    recentScans: Object.assign(recentScans, recentScans),
}

export default attendance