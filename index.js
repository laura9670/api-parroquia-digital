const express = require('express');
const app = express();
    const port = 3000;

    // MiddLeware para parsear JSON
    app.use(express.json());

    //Arreglo en memoria para guardar usuarios
    let usuarios = [
        { id: 66924293, nombre: 'Yasmid Noriega', rol: 'Administrador'},
        { id: 1144086172, nombre: 'Laura Rojas', rol: 'secretario', parroquia: 'Santa Clara de Asís'},
        { id: 1144083094, nombre: 'Franchesco Jurado', rol: 'secretario', parroquia: 'Divino niño'},
        { id: 10751733, nombre: 'Miguel Reyes', rol: 'secretario', parroquia: 'Nuestra señora del perpetuo socorro'}
    ];

    //Ruta GET para obtener usuarios
    app.get('/usuarios', (req, res)=> {
        res.json(usuarios);
    });

    //Ruta PUT para actualizar usuarios
    app.put('/usuarios/:id', (req, res) => {
        const id = parseInt(req.params.id);
        const usuario = usuarios.find(u => u.id === id);

        if (usuario) {
        //se actualiza los campos del usuario
        usuario.nombre = req.body.nombre;
        usuario.rol = req.body.rol;
        usuario.parroquia = req.body.parroquia;

        res.json({
            mensaje: 'Usuario actualizado',
            usuario: usuario
    });
        } else {
        res.status(404).json({
            mensaje: 'Usuario no encontrado'
        });
        }
    });

    app.delete('/usuarios/:id', (req, res) => {
        const id =parseInt(req.params.id);
        const index =usuarios.findIndex(u => u.id === id);

        if (index !== -1) {
            usuarios.splice(index, 1);
            res.json({ mensaje: 'Usuario eliminado'});
        }
    });

    //Ruta POST para agregar un usuario
    app.post('/usuarios', (req, res) => {
     //Aquí es donde capturamos los datos del cuerpo de la petición
    const nuevoUsuario = {
        id: req.body.id,
        nombre: req.body.nombre,
        rol: req.body.rol,
        parroquia: req. body.parroquia
    };
    
    //Se agrega al arreglo
    usuarios.push(nuevoUsuario);

     // Responder con un código 201 (creado) y el usuario creado
    res.status(201).json({ mensaje: 'Usuario agregado con éxito', usuario: nuevoUsuario});
    });

//Iniciar el servidor
    app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});
