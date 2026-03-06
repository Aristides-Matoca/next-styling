export default function SpacWidthHeigth() {
    return (
        <>
            <div className="p-4 bg-white text-black w-screen h-screen">
                {/*padding-4 margin-4 mt => margin-top pb => padding-botton l => left r => right*/}
                <div className="p-4 w-1/2 border rounded-md bg-gradient-to-t from-indigo-500 via-purple-500 to-pink-500 text-white">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima aspernatur a ullam ratione, praesentium corrupti neque, nihil recusandae tempore quia corporis illo doloremque beatae labore, temporibus architecto fugit ipsa dicta!
                    Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nihil impedit repudiandae quidem exercitationem maxime eaque! Veritatis veniam aspernatur sunt magni ullam vitae fuga eligendi in. Eligendi nam sed provident aperiam.
                </div>

                {/*space-between => espacamento entre elementos dentro da tag, space-y => vertical, space-x => horizontal*/}
                <div className="mt-5 space-y-3">
                    <p>1</p>
                    <p>2</p>
                    <p>3</p>
                    <p>4</p>
                </div>

                <div className="mt-5 w-100 h-20 space-x-5 border border-red-300">
                    <span>1</span>
                    <span>2</span>
                    <span>3</span>
                    <span>4</span>
                </div>
            </div>
        </>
    );
}