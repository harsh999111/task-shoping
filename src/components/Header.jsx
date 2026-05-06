import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';


const Header = () => {
  const totalCartItems = useSelector((state) =>
    Object.values(state.cart.items).reduce((sum, qty) => sum + qty, 0)
  )

  return (
    <div className="bg-black p-4">
      <div className="max-w-7xl mx-auto flex gap-8 justify-center sm:justify-between items-center">
        <div className='flex gap-6'>
          <Link className="text-white hover:text-blue-400" to="/shop">Shop</Link>
          <Link className="text-white hover:text-blue-400" to="/cart">Cart</Link>
        </div>
        <div className='text-sm text-white bg-gray-700 px-3 py-1 rounded-md'>
          Cart Items: {totalCartItems}
        </div>
      </div>
    </div>
  );
}

export default Header
