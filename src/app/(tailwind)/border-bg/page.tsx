export default function BorderAndBackGround() {
    return (
        <>
            <div className="p-20 bg-gray-100 bg-opacity-20 text-black space-y-4">
                {/*padding-4 margin-4 mt => margin-top pb => padding-botton l => left r => right*/}
                <div className="p-4 border-t-1 rounded border-green-500">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima aspernatur a ullam ratione, praesentium corrupti neque, nihil recusandae tempore quia corporis illo doloremque beatae labore, temporibus architecto fugit ipsa dicta!
                </div>

                {/*space-between => espacamento entre elementos dentro da tag, space-y => vertical, space-x => horizontal*/}
                <div className="p-2 border border-yellow-500">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque, exercitationem dolore? Dolorem voluptate, architecto quaerat consequuntur sit incidunt dicta odio corporis atque quod, obcaecati doloribus molestiae iste, dolores quas unde.
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde modi rem iure quo. Accusamus, ipsam? Praesentium amet est iste officia magni optio asperiores, possimus facere beatae natus nesciunt quasi aut?
                </div>

                <div className="p-2 border-2 rounded border-red-300">
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Distinctio, beatae quas dicta molestiae odit similique tempora amet neque esse voluptatibus saepe, totam corporis praesentium! Quod laudantium facere iure a reprehenderit.
                    Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptate, quas? Exercitationem rem, nobis deserunt consequuntur recusandae quo impedit, ut dolore sequi voluptates excepturi. Obcaecati autem optio sit eum, illo eveniet.
                    <button className="p-0.5 bg-blue-300 border rounded border-blue-300 hover:ring-1 ring-blue-500">Save</button>
                </div>

                <div className="p-4 border-1 rounded-full border-red-300">Text</div>

                <div className="p-4 bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 text-white">
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Vel totam beatae reprehenderit pariatur ad architecto quia cumque cum fugit ullam blanditiis eligendi laborum, voluptatum temporibus ducimus magni sunt, omnis recusandae.
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fugit necessitatibus porro vitae saepe aut placeat deserunt rerum tenetur veniam. Corrupti nisi consequuntur repellendus ea dolore excepturi iusto sapiente cum voluptatem!
                </div>

                <div className="p-4 bg-gradient-to-l from-indigo-500 via-purple-500 to-pink-500 text-white">
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Vel totam beatae reprehenderit pariatur ad architecto quia cumque cum fugit ullam blanditiis eligendi laborum, voluptatum temporibus ducimus magni sunt, omnis recusandae.
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fugit necessitatibus porro vitae saepe aut placeat deserunt rerum tenetur veniam. Corrupti nisi consequuntur repellendus ea dolore excepturi iusto sapiente cum voluptatem!
                </div>
            </div>
        </>
    );
}