export const Header = () => {
  // const product =  {  title :  'Новый продукт' ,  price :  29.99  } ;
  fetch('https://fakestoreapi.com/products')
    .then((response) => response.json())
    .then((data) => console.log(data));
  return <h1>Header</h1>;
};
