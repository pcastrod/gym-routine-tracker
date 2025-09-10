import React, { useState, ChangeEvent } from 'react';
import { Exercise } from '../types';
import { suggestExerciseName } from '../services/openai';

interface ExerciseEditorModalProps {
  exercise: Exercise | null;
  onClose: () => void;
  onSave: (exercise: Omit<Exercise, 'id' | 'orden'> | Exercise) => void;
}

const ExerciseEditorModal: React.FC<ExerciseEditorModalProps> = ({ exercise, onClose, onSave }) => {
  const [formData, setFormData] = useState<Omit<Exercise, 'id' | 'orden'>>(
    exercise || {
      ejercicio: '',
      serie1: '',
      serie2: '',
      serie3: '',
      nota1: '',
      nota2: '',
      mediaUrl: '',
    }
  );
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, mediaUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (exercise) {
      onSave({ ...exercise, ...formData });
    } else {
      onSave(formData);
    }
    onClose();
  };

  const handleSuggest = async () => {
    if (!formData.ejercicio) return;
    setLoadingSuggestions(true);
    const newSuggestions = await suggestExerciseName(formData.ejercicio);
    setSuggestions(newSuggestions);
    setLoadingSuggestions(false);
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md max-h-full overflow-y-auto shadow-2xl shadow-black/50">
        <h2 className="text-2xl font-bold mb-6">{exercise ? 'Edit Exercise' : 'Add Exercise'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <div className="flex justify-between items-center mb-1">
              <label htmlFor="ejercicio" className="block text-sm font-medium text-gray-400">Exercise Name</label>
              <button type="button" onClick={handleSuggest} disabled={loadingSuggestions || !formData.ejercicio} className="text-xs bg-gray-700 hover:bg-gray-600 text-green-400 font-semibold py-1 px-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed">
                {loadingSuggestions ? 'Suggesting...' : 'Suggest'}
              </button>
            </div>
            <Input name="ejercicio" value={formData.ejercicio} onChange={handleChange} required />
            {suggestions.length > 0 && (
              <div className="mt-2 space-x-2">
                {suggestions.map((s, i) => (
                  <button key={i} type="button" onClick={() => setFormData(prev => ({ ...prev, ejercicio: s }))} className="text-xs bg-gray-700 hover:bg-gray-600 text-gray-200 font-semibold py-1 px-2 rounded-md">
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="grid grid-cols-3 gap-3">
            <Input name="serie1" label="Set 1 Reps" value={formData.serie1} onChange={handleChange} />
            <Input name="serie2" label="Set 2 Reps" value={formData.serie2} onChange={handleChange} />
            <Input name="serie3" label="Set 3 Reps" value={formData.serie3} onChange={handleChange} />
          </div>
          <Input name="nota1" label="Note 1" value={formData.nota1} onChange={handleChange} />
          <Input name="nota2" label="Note 2" value={formData.nota2} onChange={handleChange} />
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Image/GIF</label>
            <input type="file" accept="image/gif, image/jpeg, image/png" onChange={handleFileChange} className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-gray-700 file:text-gray-200 hover:file:bg-gray-600 cursor-pointer"/>
            {formData.mediaUrl && <img src={formData.mediaUrl} alt="Preview" className="mt-3 rounded-lg w-full h-32 object-cover" />}
          </div>
          <div className="flex justify-end space-x-3 pt-4">
            <button type="button" onClick={onClose} className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-5 rounded-lg transition-colors">
              Cancel
            </button>
            <button type="submit" className="bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-2 px-5 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg active:scale-95">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface InputProps {
    name: keyof Omit<Exercise, 'id' | 'orden'>;
    label?: string; // Make label optional
    value: string;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
    required?: boolean;
}

const Input: React.FC<InputProps> = ({ name, label, value, onChange, required=false }) => (
    <div>
        {label && <label htmlFor={name} className="block text-sm font-medium text-gray-400 mb-1">{label}</label>}
        <input type="text" id={name} name={name} value={value} onChange={onChange} required={required} className="w-full bg-gray-700 border border-gray-600 rounded-lg p-2 text-white focus:ring-green-500 focus:border-green-500"/>
    </div>
);

export default ExerciseEditorModal;