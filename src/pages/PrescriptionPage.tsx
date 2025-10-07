import React from 'react'

type KeyValue = {
  label: string
  value: string
}

const InfoRow: React.FC<{ items: KeyValue[] }> = ({ items }) => {
  return (
    <div className="grid grid-cols-2 gap-2 text-sm text-slate-700">
      {items.map((item) => (
        <div key={item.label} className="flex">
          <span className="w-24 shrink-0 text-slate-500">{item.label}</span>
          <span className="font-medium">{item.value}</span>
        </div>
      ))}
    </div>
  )
}

const PrescriptionPage: React.FC = () => {
  return (
    <div className="min-h-dvh bg-slate-100 py-6 print:bg-white">
      <div className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white shadow-sm print:shadow-none">
        {/* Header */}
        <div className="relative overflow-hidden rounded-t-xl bg-gradient-to-r from-indigo-50 to-violet-50 p-5">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-indigo-600 text-white font-bold">EC</div>
            <div>
              <div className="text-lg font-semibold text-slate-900">Estetica Clinic</div>
              <div className="text-xs text-slate-500">Dermatology & Cosmetology Center</div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4 text-xs text-slate-700">
            <div className="space-y-1">
              <div className="font-semibold text-slate-900">Address</div>
              <div>123 Medical Street, Healthcare City</div>
              <div>
                Phone: <span className="font-medium">+91 98765 43210</span>
              </div>
            </div>
            <div className="space-y-1 text-right">
              <div>
                Email: <span className="font-medium">info@esteticaclinic.com</span>
              </div>
              <div>
                License: <span className="font-medium">MED-2024-KA-001</span>
              </div>
            </div>
          </div>

          {/* Watermark */}
          <div className="pointer-events-none absolute inset-0 -z-0 flex items-center justify-center opacity-5">
            <div className="text-[200px] font-black text-indigo-600 select-none">e</div>
          </div>
        </div>

        {/* Doctor/Patient Section */}
        <div className="grid grid-cols-2 gap-6 px-6 pt-6">
          <div>
            <div className="text-sm font-semibold text-indigo-700">Doctor Information</div>
            <div className="mt-3 flex items-center gap-3">
              <img
                src={new URL('../assets/Images/DoctorImg.png', import.meta.url).href}
                alt="Doctor"
                className="h-12 w-12 rounded-full object-cover ring-2 ring-indigo-100"
              />
              <div>
                <div className="font-semibold text-slate-900">Dr. Sai Danne</div>
                <div className="text-sm text-slate-600">Dermatology & Cosmetology</div>
                <div className="text-xs text-slate-500">Reg No: 12345-KA-2020</div>
              </div>
            </div>
          </div>
          <div>
            <div className="text-sm font-semibold text-indigo-700">Patient Information</div>
            <div className="mt-3">
              <InfoRow
                items={[
                  { label: 'Name:', value: 'Priya Sharma' },
                  { label: 'Patient ID:', value: 'CD: 0001' },
                  { label: 'Date:', value: '13 Aug 2025' },
                  { label: 'Time:', value: '06:04 PM' },
                ]}
              />
            </div>
          </div>
        </div>

        {/* Prescription */}
        <div className="px-6 pt-6">
          <div className="flex items-start gap-4">
            <div className="select-none text-4xl font-bold text-indigo-300">℞</div>
            <ol className="flex-1 list-decimal space-y-4 pl-5">
              <li className="flex items-start justify-between gap-3">
                <div className="font-medium text-slate-800">
                  Paracetamol 500mg
                </div>
                <div className="text-right text-sm text-slate-600">
                  <div>2 tablets, twice daily</div>
                  <div>after meals</div>
                </div>
              </li>
              <li className="flex items-start justify-between gap-3">
                <div className="font-medium text-slate-800">Vitamin C Tablets</div>
                <div className="text-right text-sm text-slate-600">
                  <div>1 tablet, once daily</div>
                </div>
              </li>
              <li className="flex items-start justify-between gap-3">
                <div className="font-medium text-slate-800">Rest and hydration</div>
                <div className="text-right text-sm text-slate-600">As needed</div>
              </li>
            </ol>
          </div>
        </div>

        {/* Treatment plan */}
        <div className="px-6 pt-8">
          <div className="mb-2 text-sm font-semibold text-slate-900">Treatment Plan</div>
          <div className="grid grid-cols-3 gap-3 text-sm">
            <div className="rounded-lg border border-slate-200 p-3">
              <div className="text-xs text-slate-500">Sessions</div>
              <div className="font-medium">1 Session</div>
            </div>
            <div className="rounded-lg border border-slate-200 p-3">
              <div className="text-xs text-slate-500">Cost</div>
              <div className="font-medium">₹1,500</div>
            </div>
            <div className="rounded-lg border border-slate-200 p-3">
              <div className="text-xs text-slate-500">Payment</div>
              <div className="font-medium">Full Advance</div>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="px-6 pt-8">
          <div className="mb-2 text-sm font-semibold text-slate-900">Medical Instructions</div>
          <ul className="list-disc space-y-1 pl-6 text-sm text-slate-700">
            <li>Take medications at regular intervals</li>
            <li>Avoid alcohol consumption during treatment</li>
            <li>Follow up appointment in 14 days</li>
            <li>Contact clinic immediately if any adverse reactions occur</li>
          </ul>
        </div>

        {/* Footer */}
        <div className="mt-8 grid grid-cols-2 gap-6 px-6 pb-6 text-xs text-slate-600">
          <div className="space-y-2">
            <div>
              Emergency Contact: <span className="font-medium">+91 98765 43210</span>
            </div>
            <div>
              Prescription ID: <span className="font-medium">RX-2025-001</span>
            </div>
            <div>
              Generated on: <span className="font-medium">13 Aug 2025</span>
            </div>
            <div className="text-[11px] text-slate-500">
              This is a digitally generated prescription. Valid for 30 days from date of issue.
            </div>
          </div>
          <div className="flex flex-col items-end justify-end">
            <div className="w-48 border-t border-slate-300 pt-1 text-center text-[11px] text-slate-500">
              Dr. Sai Danne
              <div className="text-[10px]">Doctor's Signature</div>
            </div>
          </div>
        </div>

        {/* Screen-only actions */}
        <div className="screen-only sticky bottom-0 flex items-center justify-between gap-3 border-t border-slate-200 bg-white/90 p-3 backdrop-blur print:hidden">
          <a href="/" className="text-sm text-indigo-700 hover:underline">Back to Home</a>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-md bg-indigo-600 px-3 py-2 text-sm font-medium text-white shadow hover:bg-indigo-500"
          >
            Print
          </button>
        </div>
      </div>
    </div>
  )
}

export default PrescriptionPage
