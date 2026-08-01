import { Input } from '@/components/ui/input';
import '../index.css';
import { Icon, ShoppingCart } from 'lucide-react';


function Navbar() {
    return <nav className='flex bg-amber-200 p-2 px-5 pt-2.5 justify-between'>
        <div className="flex  bg-amber-400 gap-7">
            <h2 className='font-bold'>orde<span className='font-light text-orange-600/100'>x</span></h2>
            <Input placeholder='search deshes...' className='w-100 rounded-2xl ' />
        </div>
        <div className="text-white bg-black flex gap-3 ">
            <ShoppingCart className='' />
            <p>Cart</p>
        </div>

    </nav>
}

export function Menu() {
    return (
        <>
            <Navbar />
            <h1>hello from menu page</h1>
        </>
    )
}