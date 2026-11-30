import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\CourseController::today
* @see app/Http/Controllers/CourseController.php:20
* @route '/courses/{course}/sessions/today'
*/
export const today = (args: { course: number | { id: number } } | [course: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: today.url(args, options),
    method: 'post',
})

today.definition = {
    methods: ["post"],
    url: '/courses/{course}/sessions/today',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\CourseController::today
* @see app/Http/Controllers/CourseController.php:20
* @route '/courses/{course}/sessions/today'
*/
today.url = (args: { course: number | { id: number } } | [course: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { course: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { course: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            course: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        course: typeof args.course === 'object'
        ? args.course.id
        : args.course,
    }

    return today.definition.url
            .replace('{course}', parsedArgs.course.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\CourseController::today
* @see app/Http/Controllers/CourseController.php:20
* @route '/courses/{course}/sessions/today'
*/
today.post = (args: { course: number | { id: number } } | [course: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: today.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\CourseController::today
* @see app/Http/Controllers/CourseController.php:20
* @route '/courses/{course}/sessions/today'
*/
const todayForm = (args: { course: number | { id: number } } | [course: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: today.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\CourseController::today
* @see app/Http/Controllers/CourseController.php:20
* @route '/courses/{course}/sessions/today'
*/
todayForm.post = (args: { course: number | { id: number } } | [course: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: today.url(args, options),
    method: 'post',
})

today.form = todayForm

const sessions = {
    today: Object.assign(today, today),
}

export default sessions