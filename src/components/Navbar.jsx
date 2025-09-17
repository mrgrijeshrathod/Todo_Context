import Logo from "../assets/react.svg"

const Navbar = ({ logo = "Todo-Context" }) => {



    return (
        <nav className="bg-cyan-800 py-2 px-8">
            <div className="flex items-center justify-center">
                <img src={Logo} alt="" />
                <h1 className="font-bold text-xl text-white">{logo}</h1>
            </div>
        </nav>
    )
}

export default Navbar