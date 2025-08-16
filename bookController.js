import books from "./database.js"
import { v4 as uuidv4 } from 'uuid';


function getAll(req, res) {
    const data = books;
    res.json(data);

}

function deleteBooks(req, res) {
    const id = req.params.id  ;
    const index = books.findIndex(b => b.id === id);
    if(index === -1){
    res.json({
        message: "Libro no encontrado",

    });
    }
    const deleteBooks=books.splice(index, 1)[0];
    res.json({
        message: "Eliminado con éxito",
        book:deleteBooks

    });
}

function create(req, res) {
    console.log("datos guardados");
    let body = req.body;

    const newBook = {
        id : uuidv4(),
        tittle : body.title,
        author : body.author,
        year : body.year
    }
    books.push(newBook);
    res.json(newBook);

}

export { getAll, deleteBooks, create };
