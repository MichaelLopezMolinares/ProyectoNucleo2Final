const taskService = require('../service/GrupoService');

class TaskController {
    // CREATE a new task
    async create(req, res) {
        try {
        const task = await taskService.crearGrupoService("ola", "test", 30);
        res.status(201).json({
            success: true,
            message: 'Task created successfully',
            data: task
        });
        } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
        }
    }

    async getAll(req, res) {
        try {
        const task = await taskService.consultarTodosService();
        res.status(201).json({
            success: true,
            message: 'Succesful query',
            data: task
        });
        } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
        }
    }
}

module.exports = new TaskController(); 
