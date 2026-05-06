import { Link } from 'react-router-dom';


const data = ["Home","Shop","Contact"]
const Header = () => {
  const getPath = (item) => {
    if (item === 'Home') return '/'
    if (item === 'Shop') return '/shop'
    return '/'
  }

  return (
    <div className="bg-black p-4 ">
      <div className="flex gap-8 justify-center ">
      {
        data.map((x)=>{
          return(
            <Link
              key={x}
              className="text-white cursor-pointer hover:transition-transform hover:scale-110 hover:text-blue-400"
              to={getPath(x)}
            >
              {x}
            </Link>
          )
        })
      }
        
      </div>
    </div>
  );
}

export default Header
