import React from 'react'

function Contact_Detail() {
  return (
    <div className="border border-[#39A9FF]/20 bg-[#111C33]/70 rounded-xl p-8">

        <p className="text-[#39A9FF] text-xs font-semibold tracking-widest mb-4">
            CONNECTION DETAILS
        </p>

        <h2 className="text-2xl font-bold text-[#E8EEF8] mb-6">
            Let's Talk.
        </h2>

        <div className="space-y-6">

            <div>
                <p className="text-[#91A5C5] text-xs tracking-widest mb-2">
                    EMAIL ADDRESS
                </p>
                <p className="text-[#39A9FF] font-medium">
                    cy4adil@gmail.com
                </p>
            </div>

            <div>
                <p className="text-[#91A5C5] text-xs tracking-widest mb-2">
                    LOCATION
                </p>
                <p className="text-[#E8EEF8]">
                    Lahore, Pakistan
                </p>
            </div>

            <div>
                <p className="text-[#91A5C5] text-xs tracking-widest mb-2">
                    DEVELOPER STATUS
                </p>
                <p className="text-green-400 text-sm animate-pulse">
                    AVAILABLE
                </p>
            </div>

        </div>
    </div>
  )
}

export default Contact_Detail
