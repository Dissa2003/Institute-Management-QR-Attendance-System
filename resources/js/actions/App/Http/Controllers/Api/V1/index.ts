import AuthTokenController from './AuthTokenController'
import AttendanceScanController from './AttendanceScanController'

const V1 = {
    AuthTokenController: Object.assign(AuthTokenController, AuthTokenController),
    AttendanceScanController: Object.assign(AttendanceScanController, AttendanceScanController),
}

export default V1