export default function FlexBoxGrid() {
    return (
        <>
            <div className="p-4 bg-white text-black w-screen h-screen space-y-4">
                {/*FlexBox */}
                <div className="flex justify-center items-center space-x-4">
                    <div className="w-24 h-24 p-4 text-white bg-gradient-to-t from-indigo-500 via-purple-500 to-pink-500" />
                    <div className="w-24 h-24 p-4 text-white bg-gradient-to-t from-indigo-500 via-purple-500 to-pink-500" />
                    <div className="w-24 h-24 p-4 text-white bg-gradient-to-t from-indigo-500 via-purple-500 to-pink-500" />
                </div>
                
                <div className="flex justify-center items-center space-x-4">
                    <div className="w-24 h-24 p-4 text-white bg-gradient-to-t from-indigo-500 via-purple-500 to-pink-500" />
                    <div className="flex-grow flex-shrink-0 w-24 h-24 p-4 text-white bg-gradient-to-t from-indigo-500 via-purple-500 to-pink-500" />
                    <div className="w-24 h-24 p-4 text-white bg-gradient-to-t from-indigo-500 via-purple-500 to-pink-500" />
                </div>
                { /*<br />*/ }
                {/*Grid */}
                <div className="grid grid-cols-4 gap-4 bg-gray-400">
                    <div className="col-span-3 p-4 text-white bg-gradient-to-t from-indigo-500 via-purple-500 to-pink-500" />
                    <div className="p-4 text-white bg-gradient-to-t from-indigo-500 via-purple-500 to-pink-500" />
                    <div className="p-4 text-white bg-gradient-to-t from-indigo-500 via-purple-500 to-pink-500" />
                    <div className="col-span-4 p-4 text-white bg-gradient-to-t from-indigo-500 via-purple-500 to-pink-500" />
                    <div className="p-4 text-white bg-gradient-to-t from-indigo-500 via-purple-500 to-pink-500" />
                    <div className="p-4 text-white bg-gradient-to-t from-indigo-500 via-purple-500 to-pink-500" />
                    <div className="p-4 text-white bg-gradient-to-t from-indigo-500 via-purple-500 to-pink-500" />
                    <div className="p-4 text-white bg-gradient-to-t from-indigo-500 via-purple-500 to-pink-500" />
                    <div className="p-4 text-white bg-gradient-to-t from-indigo-500 via-purple-500 to-pink-500" />
                    <div className="p-4 text-white bg-gradient-to-t from-indigo-500 via-purple-500 to-pink-500" />
                    <div className="row-span-2 p-4 text-white bg-gradient-to-t from-indigo-500 via-purple-500 to-pink-500" />
                    <div className="p-4 text-white bg-gradient-to-t from-indigo-500 via-purple-500 to-pink-500" />
                </div>

                <div className="grid grid-cols-4 grid-rows-2 gap-4">
                    <div className="bg-blue-500 col-span-2 row-span-2">Div1</div>
                    <div className="bg-green-500 col-span-2">Div2</div>
                    <div className="bg-yellow-500">Div3</div>
                    <div className="bg-red-500">Div4</div>
                </div>
            </div>
        </>
    );
}