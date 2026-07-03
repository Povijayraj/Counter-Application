 function Navbar() {
  return (
    <nav className=" w-full h-20 bg-white ">
      <div className=" m-3 pl-10 ">
        <div className=" flex items-center gap-3 ">
          <div className=" h-9 w-9 rounded-xl bg-gradient-to-br from-blue-600 to-red-500 shadow-md " />
          <div>
            <div className="  font-bold text-5xl text-gray-900 ">
              Counter
            </div>
            <div className=" text-sm text-gray-600">
              useState 
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar