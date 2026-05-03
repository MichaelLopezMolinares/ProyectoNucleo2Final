class EstadosGrupo {
    constructor(name) {
        if(this.constructor == EstadosGrupo) {
            throw new Error("Las clases abstractas no pueden ser instanciadas");
        }

        if(this.asignarDocente == undefined) {
          throw new Error("Se debe implementar el metodo asignarDocente");
        };

        if(this.asignarEstudiante == undefined) {
            throw new Error("Se debe implementar el metodo asignarEstudiante");
        };

        if(this.agregarSesion == undefined) {
            throw new Error("Se debe implementar el metodo agregarSesion");
        };

        if(this.eliminarSesion == undefined) {
            throw new Error("Se debe implementar el metodo eliminarSesion");
        };

        if(this.iniciar == undefined) {
            throw new Error("Se debe implementar el metodo iniciar");
        };

        if(this.finalizar == undefined) {
            throw new Error("Se debe implementar el metodo finalizar");
        };

        if(this.cancelar == undefined) {
            throw new Error("Se debe implementar el metodo cancelar");
        };
    };
}


    class EnPreparacion extends EstadosGrupo {
        asignarDocente() {
            throw new Error("Method not implemented.");
        }
        asignarEstudiante() {
            throw new Error("Method not implemented.");
        }
        agregarSesion() {
            throw new Error("Method not implemented.");
        }
        eliminarSesion() {
            throw new Error("Method not implemented.");
        }
        iniciar() { 
            throw new Error("Method not implemented.");
        }
        finalizar() {
            throw new Error("Method not implemented.");
        }
        cancelar() {
            throw new Error("Method not implemented.");
        }

    }

class EnCurso extends EstadosGrupo {
    asignarDocente() {
        throw new Error("Method not implemented.");
    }
    asignarEstudiante() {
        throw new Error("Method not implemented.");
    }
    agregarSesion() {
        throw new Error("Method not implemented.");
    }
    eliminarSesion() {
        throw new Error("Method not implemented.");
    }
    iniciar() { 
        throw new Error("Method not implemented.");
    }
    finalizar() {
        throw new Error("Method not implemented.");
    }
    cancelar() {
        throw new Error("Method not implemented.");
    }

}

class Finalizado extends EstadosGrupo {
    asignarDocente() {
        throw new Error("Method not implemented.");
    }
    asignarEstudiante() {
        throw new Error("Method not implemented.");
    }
    agregarSesion() {
        throw new Error("Method not implemented.");
    }
    eliminarSesion() {
        throw new Error("Method not implemented.");
    }
    iniciar() { 
        throw new Error("Method not implemented.");
    }
    finalizar() {
        throw new Error("Method not implemented.");
    }
    cancelar() {
        throw new Error("Method not implemented.");
    }

}

class Cancelado extends EstadosGrupo {
    asignarDocente() {
        throw new Error("Method not implemented.");
    }
    asignarEstudiante() {
        throw new Error("Method not implemented.");
    }
    agregarSesion() {
        throw new Error("Method not implemented.");
    }
    eliminarSesion() {
        throw new Error("Method not implemented.");
    }
    iniciar() { 
        throw new Error("Method not implemented.");
    }
    finalizar() {
        throw new Error("Method not implemented.");
    }
    cancelar() {
        throw new Error("Method not implemented.");
    }

}

