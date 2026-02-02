const socket = io();

    // console.log('clieentes conectados: ' + io.engine.clientsCount);
    // console.log(socket.id + ' connected');

    function checkSocketStatus() {
        console.log(`El estado del socket es: ${socket.connected}`);
    }

    socket.on('connect', () => {
        console.log(`el socket ${socket.id} se ha conectado`);
        checkSocketStatus();
    });

    socket.on('connect_error', (err) => {
        console.log(`Error de conexion: ${err.message}`);
    });
    socket.on('disconnect', () => {
        console.log(`el socket ${socket.id} se ha desconectado`);
        checkSocketStatus();
    });

    socket.on('reconnect_attempt', ()=>{
        console.log(`Intentando reconectar el socket 🫥`);
    });

    socket.on('reconnect', ()=>{
        console.log(`El socket ${socket.id} se ha reconectado en el intento 🎉`);
    });