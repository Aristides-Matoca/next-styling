'use client'

export default function InputDropdown() {
    return (
        <div className="flex items-center flex-col p-4 space-y-6">
            <h1>Input Dropdown</h1>

            <div className="bg-white container text-black mx-auto py-4 px-8 rounded">
                <h2>Component Input</h2>

                <div className="space-y-3">
                    <input
                        type="text"
                        placeholder="Enter text..."
                        className="text-black w-full border border-gray-800 rounded py-1 px-2 text-sm placeholder:text-gray-500 focus:outline-none"
                    />

                    <input
                        type="text"
                        placeholder="Enter text..."
                        className="text-black w-full border border-gray-800 rounded py-2 px-3 text-base placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-blue-300 focus:border-hidden"
                    />

                    <input
                        type="text"
                        placeholder="Enter text..."
                        className="text-black w-full border border-blue-800 rounded py-3 px-3 text-md ring-opacity-50 placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-blue-300"
                    />

                    <input
                        type="text"
                        placeholder="Enter text..."
                        className="text-black w-full border border-blue-800 rounded py-3 px-3 text-lg transition duration-1000 ease-in-out placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-blue-300"
                    />
                </div>
            </div>

            <div className="bg-white container max-auto py-4 px-8 text-black rounded">
                <h2>Component Dropdown</h2>

                <div className="relative">
                    <button className="flex items-center justify-center bg-white border border-gray-300 focus:border-blue-500 rounded px-3 py-1 text-sm text-gray-800 placeholder-gray-300 focus:outline-none shadow">
                        Botão

                        <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </button>

                    <div className="absolute bg-white border border-gray-200 py-1 shadow-md rounded w-25" >
                        <a href="" className="block text-sm text-gray-500 px-3 py-1 bg-white hover:bg-gray-100" >Link 1</a>
                        <a href="" className="block text-sm text-gray-500 px-3 py-1 bg-white hover:bg-gray-100" >Link 2</a>
                        <a href="" className="block text-sm text-gray-500 px-3 py-1 bg-white hover:bg-gray-100" >Link 3</a>
                        <a href="" className="block text-sm text-gray-500 px-3 py-1 bg-white hover:bg-gray-100" >Link 4</a>
                        <a href="" className="block text-sm text-gray-500 px-3 py-1 bg-white hover:bg-gray-100" >Link 5</a>

                        
                    </div>
                </div>
            </div>
        </div>
    )
}