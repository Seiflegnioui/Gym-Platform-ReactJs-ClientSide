import React from 'react';
import { useAppContext } from '../../api/AppContext';

export default function Categories() {
  const { StoreComponent, setStoreComponent } = useAppContext();

  const handleClick = (componentName) => {
    setStoreComponent({ component: componentName, active: true });
  };

  return (
    <div className='fixed'>
      <ul className='flex space-x-4 font-medium m-6' style={{ fontFamily: 'poppins' }}>
        <li
          className={`cursor-pointer ${StoreComponent.component === 'material' && StoreComponent.active ? 'text-red-700' : 'text-black'}`}
          onClick={() => handleClick('material')}
        >
          Material
        </li>
        <li
          className={`cursor-pointer ${StoreComponent.component === 'supplements' && StoreComponent.active ? 'text-red-700' : 'text-black'}`}
          onClick={() => handleClick('supplements')}
        >
          Supplements
        </li>
       
        <li
          className={`cursor-pointer ${StoreComponent.component === 'coachs' && StoreComponent.active ? 'text-red-700' : 'text-black'}`}
          onClick={() => handleClick('coachs')}
        >
          Coachs
        </li>
      </ul>
    </div>
  );
}
