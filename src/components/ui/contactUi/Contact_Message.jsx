import React from 'react'

function Contact_Message() {
  return (
    <div className="border border-[#39A9FF]/20 bg-[#111C33]/70 rounded-xl p-8">

        <p className="text-[#39A9FF] text-xs font-semibold tracking-widest mb-4">
            02 / TRANSMISSION
        </p>

        <h2 className="text-2xl font-bold text-[#E8EEF8] mb-6">
            Send a Message.
        </h2>

        <form className="space-y-5">

            <div>
                <label className="block text-[#91A5C5] text-sm mb-2">
                    Your Name
                </label>
                <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full bg-[#080E1B] border border-[#39A9FF]/20 rounded-lg px-4 py-3 text-[#E8EEF8] outline-none focus:border-[#39A9FF]"
                />
            </div>

            <div>
                <label className="block text-[#91A5C5] text-sm mb-2">
                    Your Email
                </label>
                <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full bg-[#080E1B] border border-[#39A9FF]/20 rounded-lg px-4 py-3 text-[#E8EEF8] outline-none focus:border-[#39A9FF]"
                />
            </div>

            <div>
                <label className="block text-[#91A5C5] text-sm mb-2">
                    Message
                </label>
                <textarea
                    rows="4"
                    placeholder="Write your message..."
                    className="w-full bg-[#080E1B] border border-[#39A9FF]/20 rounded-lg px-4 py-3 text-[#E8EEF8] outline-none focus:border-[#39A9FF]"
                ></textarea>
            </div>

            <button
                type="button"
                className="w-full bg-[#2379E8] hover:bg-[#39A9FF] text-white font-semibold tracking-widest rounded-lg py-3 transition-colors duration-300"
            >
                INITIATE COMMUNICATION
            </button>

        </form>
    </div>
  )
}

export default Contact_Message
