const {initializeApp} = require('firebase-admin/app')
const {getFirestore} = require('firebase-admin/firestore')
const {onRequest} = require('firebase-functions/v2/https')

initializeApp()

const db = getFirestore()

// Public on purpose: backs the shareable invoice link. Reached through the
// /api/getInvoiceById rewrite in ../firebase.json.
exports.getInvoiceByIdV2 = onRequest(
    {
        region: 'us-central1',
        invoker: 'public',
        cors: true,
        memory: '256MiB',
        timeoutSeconds: 60,
        maxInstances: 10,
        // Same identity the 1st gen function ran as
        serviceAccount: 'encelerate-sys@appspot.gserviceaccount.com',
    },
    (req, res) => {
        if (!(req.body && req.body.id)) return res.send()
        const {id} = req.body
        return db.collection('invoices').doc(id).get().then(doc => {
            if (!doc.exists) return res.json({error: true, message: 'No invoice here!'})
            const data = doc.data()
            data.id = id
            return res.json({error: false, data})
        }).catch(error => res.json({error: true, message: error}))
    }
)
