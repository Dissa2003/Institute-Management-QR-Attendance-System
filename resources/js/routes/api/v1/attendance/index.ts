import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Api\V1\AttendanceScanController::__invoke
* @see app/Http/Controllers/Api/V1/AttendanceScanController.php:17
* @route '/api/v1/attendance/scan'
*/
export const scan = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: scan.url(options),
    method: 'post',
})

scan.definition = {
    methods: ["post"],
    url: '/api/v1/attendance/scan',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\V1\AttendanceScanController::__invoke
* @see app/Http/Controllers/Api/V1/AttendanceScanController.php:17
* @route '/api/v1/attendance/scan'
*/
scan.url = (options?: RouteQueryOptions) => {
    return scan.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\V1\AttendanceScanController::__invoke
* @see app/Http/Controllers/Api/V1/AttendanceScanController.php:17
* @route '/api/v1/attendance/scan'
*/
scan.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: scan.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\V1\AttendanceScanController::__invoke
* @see app/Http/Controllers/Api/V1/AttendanceScanController.php:17
* @route '/api/v1/attendance/scan'
*/
const scanForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: scan.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\V1\AttendanceScanController::__invoke
* @see app/Http/Controllers/Api/V1/AttendanceScanController.php:17
* @route '/api/v1/attendance/scan'
*/
scanForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: scan.url(options),
    method: 'post',
})

scan.form = scanForm

const attendance = {
    scan: Object.assign(scan, scan),
}

export default attendance