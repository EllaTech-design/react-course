// useState Hook
import { useState } from 'react';
import ItemList from './ItemList';

function Content({items, handleDelete, handleCheck}) {

  return(
     <main>
      {items.length ? (
          <ItemList
              items={items}
              handleCheck={handleCheck}
              handleDelete={handleDelete}
           />   
        ) : (
          <p style={{marginTop:'2rem'}}>Your list is Empty</p>
        )}
      
     </main>
  );
}

export default Content