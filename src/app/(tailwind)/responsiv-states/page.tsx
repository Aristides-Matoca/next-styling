export default function ResponsiveState() {
    return (
        <>
            <div className="p-4 bg-white text-black w-screen h-screen">
                {/*Responsivity (Breakpoints) */}
               <div className="w-screen h-30 p-4 sm:text-white bg-gradient-to-t from-indigo-500 via-purple-500 to-pink-500">
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit. Similique, vel! Et maiores perferendis molestias dolores doloremque itaque optio modi facere blanditiis. Dolor sequi libero reiciendis labore quis iste cum possimus.
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quam, incidunt quia. Eius quam eligendi provident quae, molestias labore quisquam sint dolorem illo quasi dicta deserunt hic non assumenda, reprehenderit explicabo?
               </div>

                {/*States(hover, focus...) */}
               <h1>Hello Tailwind</h1>
               <div className="group w-72 bg-gray-400 p-4">
                    <h4 className="font-bold dark:text-red-500 group-hover:text-blue-400">Titulo do meu Card</h4>
                    <p className="text-sm group-hover:text-red-400">
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iusto itaque, repellendus esse placeat ad perferendis corporis explicabo porro veniam, illo consectetur magnam. Mollitia dignissimos exercitationem numquam aspernatur ab, maxime id.
                    </p>
               </div>
            </div>
        </>
    );
}