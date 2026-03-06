'use client'

export default function CardButton() {
    return (
        <div className="flex items-center flex-col p-4 space-y-4">
            <h1>Card Button</h1>

            <div className="container mx-auto py-4 px-8">
                <h2>Component Card</h2>
                
                <div className="dark:bg-gray-500 rounded-lg shadow-md overflow-hidden p-4">
                    <div className="w-full border-b border-gray-800 dark:border-red-300">
                        <h3 className="font-bold">Header</h3>
                    </div>

                    <div>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi fugit non a, quisquam mollitia odio iste
                        ratione sapiente repellendus nobis placeat tempora obcaecati accusamus quaerat unde cumque voluptatum dicta
                        eius.
                    </div>

                    <div className="w-full border-t border-gray-800 dark:border-gray-300">
                        <h3 className="font-bold">Footer</h3>
                    </div>
                </div>
            </div>

            <hr className="bg-white text-white" />

            <div className="flex items-center flex-col space-y-3">
                <h2>Component Button</h2>

                <div className="space-x-4 flex flex-row justify-center items-center">
                    <div>
                        <button className="text-sm bg-blue-500 mx-auto px-4 py-1 rounded shadow">Save</button>
                    </div>

                    <div>
                        <button className="text-sm bg-blue-500 mx-auto px-6 py-2 rounded shadow">Save</button>
                    </div>

                    <div>
                        <button className="text-base bg-blue-500 mx-auto px-8 py-3 rounded shadow">Save</button>
                    </div>
                </div>
            </div>
        </div>
    )
}