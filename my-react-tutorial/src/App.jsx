import Header from './Header.jsx';
import SearchItem from './SearchItem.jsx';
import AddItem from './AddItem.jsx';
import Footer from './Footer.jsx';
import Content from './Content.jsx'
import { useState } from 'react';

//HOW TO STYLE REACT COMPONENT WITH CSS
        // 1. EXTERNAL
        // 2. MODULES
        // 3. INLINE
function App() {
    const [items, setItems] = useState(JSON.parse(localStorage.getItem('shoppinglist')) 
  );
    const [newItem, setNewItem] = useState('')
    const [search, setSearch] = useState('')

    const setAndSaveItems = (newItems) => {
      setItems(newItems);
        localStorage.setItem('shoppinglist', JSON.stringify(newItems)); 
    };

    const addItem = (item) => {
      const id = items.length ? items[items.length - 1]. id + 1 : 1;
      const myNewItem = { id, checked: false, item };
      const listItems = [...items, myNewItem];
      setAndSaveItems(listItems);
    }

    const handleCheck = (id) => {
        const listItems = items.map((item) => item.id === id ? { ...item, checked: !item.checked } : item);
        setAndSaveItems(listItems);  
    }

    const handleDelete = (id) => {
      const listItems = items.filter((item) => item.id !== id);
      setAndSaveItems(listItems);
    }

    const handleSubmit = (e) => {
      e.preventDefault();
      if (!newItem) return;
      addItem(newItem);
      setNewItem('');
  
    }
  return (
    <div className="App">
     <Header title= "Grocery List"/>
     <AddItem 
       newItem={newItem}
       setNewItem={setNewItem}
       handleSubmit={handleSubmit}
     />
     <SearchItem
        search={search}
        setSearch={setSearch}
     />
     <Content 
       items={items.filter(item => ((item.item).toLowerCase()).includes(search.toLowerCase()))}
       setItems={setItems}
       handleCheck={handleCheck}
       handleDelete={handleDelete}
     />
     <Footer length={items.length} />
    </div>
   
  );
}

export default App;