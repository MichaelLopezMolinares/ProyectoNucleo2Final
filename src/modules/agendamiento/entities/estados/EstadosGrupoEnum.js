class EstadosGrupoEnum {
    static enPreparacion = 1;
    static enCurso = 2;
    static finalizado = 3;
    static cancelado = 4;

    static returnEstado(val){
        switch (val){
            case "En preparacion":
                return this.enPreparacion;
                break;
            
            case "En curso":
                return this.enCurso;
                break;

            case "Finalizado":
                return this.finalizado;
                break;

            case "Cancelado":
                return this.cancelado;
                break;
            
        }
    }
}