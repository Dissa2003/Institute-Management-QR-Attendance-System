import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Api\V1\AttendanceScanController::__invoke
* @see app/Http/Controllers/Api/V1/AttendanceScanController.php:17
* @route '/api/v1/attendance/scan'
*/
const AttendanceScanController = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: AttendanceScanController.url(options),
    method: 'post',
})

AttendanceScanController.definition = {
    methods: ["post"],
    url: '/api/v1/attendance/scan',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\V1\AttendanceScanController::__invoke
* @see app/Http/Controllers/Api/V1/AttendanceScanController.php:17
* @route '/api/v1/attendance/scan'
*/
AttendanceScanController.url = (options?: RouteQueryOptions) => {
    return AttendanceScanController.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\V1\AttendanceScanController::__invoke
* @see app/Http/Controllers/Api/V1/AttendanceScanController.php:17
* @route '/api/v1/attendance/scan'
*/
AttendanceScanController.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: AttendanceScanController.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\V1\AttendanceScanController::__invoke
* @see app/Http/Controllers/Api/V1/AttendanceScanController.php:17
* @route '/api/v1/attendance/scan'
*/
const AttendanceScanControllerForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: AttendanceScanController.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\V1\AttendanceScanController::__invoke
* @see app/Http/Controllers/Api/V1/AttendanceScanController.php:17
* @route '/api/v1/attendance/scan'
*/
AttendanceScanControllerForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: AttendanceScanController.url(options),
    method: 'post',
})

AttendanceScanController.form = AttendanceScanControllerForm

export default AttendanceScanController