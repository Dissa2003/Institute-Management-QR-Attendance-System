import auth from './auth'
import attendance from './attendance'

const v1 = {
    auth: Object.assign(auth, auth),
    attendance: Object.assign(attendance, attendance),
}

export default v1