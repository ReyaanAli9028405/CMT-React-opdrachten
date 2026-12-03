import menu from '../data.js'
import { useState } from 'react';
import MenuItem from './menuItem.jsx';
const Menulist = () => {
    const [dishes, setDishes] = useState(menu);

    return (  <section className="menu">
      {dishes.map((dish) => (
        <MenuItem key={dish.id} title={dish.title} price={dish.price} img={dish.img} desc={dish
            .desc
        }/>
      ))}
    </section>
     );
}
 
export default Menulist;