import Api from './Api'
import DashboardController from './DashboardController'
import StudentController from './StudentController'
import CourseController from './CourseController'
import ClassSessionController from './ClassSessionController'
import LiveScannerController from './LiveScannerController'
import AttendanceScannerController from './AttendanceScannerController'
import BillingPageController from './BillingPageController'
import BillingController from './BillingController'
import GenerateMonthlyInvoicesController from './GenerateMonthlyInvoicesController'
import AdminLedgerController from './AdminLedgerController'
import TeacherLedgerController from './TeacherLedgerController'
import StudentPortalController from './StudentPortalController'
import PaymentReceiptController from './PaymentReceiptController'
import Settings from './Settings'

const Controllers = {
    Api: Object.assign(Api, Api),
    DashboardController: Object.assign(DashboardController, DashboardController),
    StudentController: Object.assign(StudentController, StudentController),
    CourseController: Object.assign(CourseController, CourseController),
    ClassSessionController: Object.assign(ClassSessionController, ClassSessionController),
    LiveScannerController: Object.assign(LiveScannerController, LiveScannerController),
    AttendanceScannerController: Object.assign(AttendanceScannerController, AttendanceScannerController),
    BillingPageController: Object.assign(BillingPageController, BillingPageController),
    BillingController: Object.assign(BillingController, BillingController),
    GenerateMonthlyInvoicesController: Object.assign(GenerateMonthlyInvoicesController, GenerateMonthlyInvoicesController),
    AdminLedgerController: Object.assign(AdminLedgerController, AdminLedgerController),
    TeacherLedgerController: Object.assign(TeacherLedgerController, TeacherLedgerController),
    StudentPortalController: Object.assign(StudentPortalController, StudentPortalController),
    PaymentReceiptController: Object.assign(PaymentReceiptController, PaymentReceiptController),
    Settings: Object.assign(Settings, Settings),
}

export default Controllers