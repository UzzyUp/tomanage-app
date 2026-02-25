import React, { useState } from 'react';
import Input from '../common/Input';
import Button from '../common/Button';
import Select from '../common/Select';
import Card from '../common/Card';

const TaskForm = ({ onSubmit, initialData = null, onCancel }) => {
    const [formData, setFormData] = useState(initialData || {
        title: '',
        description: '',
        category: 'Trabajo',
        priority: 'Medium',
        weight: 1,
        deadline: '',
        status: 'pending'
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({
            ...formData,
            id: initialData?.id || Date.now(),
            createdAt: initialData?.createdAt || new Date().toISOString()
        });
    };

    return (
        <Card className="m-4">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <h2 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>
                    {initialData ? 'Editar Tarea' : 'Nueva Tarea'}
                </h2>

                <Input
                    label="Título de la tarea"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Ej: Comprar materiales"
                    required
                />

                <Input
                    label="Descripción / Acciones"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Acciones a realizar..."
                />

                <div className="flex gap-4">
                    <Select
                        label="Categoría"
                        name="category"
                        className="flex-1"
                        value={formData.category}
                        onChange={handleChange}
                        options={[
                            { label: 'Trabajo', value: 'Trabajo' },
                            { label: 'Hogar', value: 'Hogar' },
                            { label: 'Salud', value: 'Salud' },
                            { label: 'Personal', value: 'Personal' }
                        ]}
                    />
                    <Select
                        label="Prioridad"
                        name="priority"
                        className="flex-1"
                        value={formData.priority}
                        onChange={handleChange}
                        options={[
                            { label: 'Alta', value: 'High' },
                            { label: 'Media', value: 'Medium' },
                            { label: 'Baja', value: 'Low' }
                        ]}
                    />
                </div>

                <div className="flex gap-4">
                    <Input
                        label="Fecha límite"
                        type="datetime-local"
                        name="deadline"
                        className="flex-1"
                        value={formData.deadline}
                        onChange={handleChange}
                        required
                    />
                    <Input
                        label="Ponderación (1-10)"
                        type="number"
                        name="weight"
                        min="1"
                        max="10"
                        className="flex-1"
                        value={formData.weight}
                        onChange={handleChange}
                    />
                </div>

                <div className="flex gap-2 mt-2">
                    <Button type="submit" className="flex-1">
                        {initialData ? 'Guardar Cambios' : 'Crear Tarea'}
                    </Button>
                    {onCancel && (
                        <Button variant="ghost" onClick={onCancel}>
                            Cancelar
                        </Button>
                    )}
                </div>
            </form>
        </Card>
    );
};

export default TaskForm;
