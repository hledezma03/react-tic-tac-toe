export const SaveGameToStorage = (board, turn) => {
    window.localStorage.setItem('board', JSON.stringify(board))
    window.localStorage.setItem('turn', turn)
  }

export const ResetGameStorage = () => {
    window.localStorage.removeItem('board')
    window.localStorage.removeItem('turn')
  }


//Ejercicio de .reduce():

const carrito = [
  { nombre: 'Laptop', precio: 1000, categoria: 'electronica' },
  { nombre: 'Ratón', precio: 25, categoria: 'electronica' },
  { nombre: 'Teclado', precio: 50, categoria: 'electronica' },
  { nombre: 'Monitor', precio: 200, categoria: 'electronica' },
  { nombre: 'Camiseta', precio: 20, categoria: 'ropa' },
  { nombre: 'Pantalones', precio: 40, categoria: 'ropa' },
  { nombre: 'Zapatos', precio: 60, categoria: 'ropa' }
];


const total = carrito.reduce((acc, producto) => {
    const precioTotal = acc.total + producto.precio
    const catCont = acc.categoriaCount
    catCont[producto.categoria] = (catCont[producto.categoria] || 0) + 1
    return { total: precioTotal, categoriaCount: catCont }
}, { total: 0, categoriaCount: {} })