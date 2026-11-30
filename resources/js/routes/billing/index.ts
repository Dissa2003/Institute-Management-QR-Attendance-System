import invoices from './invoices'
import payments from './payments'

const billing = {
    invoices: Object.assign(invoices, invoices),
    payments: Object.assign(payments, payments),
}

export default billing