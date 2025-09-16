const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
    amount: Number,
    date: Date,
    method: String,
    note: String
}, { _id: false });

const BillingSchema = new mongoose.Schema({
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
    insurance: {
        provider: String,
        policyNumber: String,
        policyStatus: { type: String, default: 'inactive' } // ✅ Add this line
    },
    balance: { type: Number, default: 0 },
    transactions: [TransactionSchema]
}, { timestamps: true });

module.exports = mongoose.model('Billing', BillingSchema);
