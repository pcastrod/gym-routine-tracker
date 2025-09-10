
import { Routine } from './types';

export const INITIAL_ROUTINES: Routine[] = [
  {
    id: 'default-routine-1',
    name: 'Mi Rutina',
    exercises: [
        { id: 'ex1', orden: 1, ejercicio: 'ABDOMINAL CORTAPLUMA', serie1: '8', serie2: '10', serie3: '12', nota1: 'LENTO', nota2: '' },
        { id: 'ex2', orden: 2, ejercicio: 'BLOQUE FRONTAL DESPLAZAMIENTO', serie1: '8', serie2: '10', serie3: '12', nota1: 'MANTENER 3 SEG.', nota2: 'LENTO' },
        { id: 'ex3', orden: 3, ejercicio: 'BICHO MUERTO ELASTICO', serie1: '8', serie2: '10', serie3: '12', nota1: 'X LADO', nota2: 'MANTENER 3 SEG.' },
        { id: 'ex4', orden: 4, ejercicio: 'ABDOMINAL DELFIN FITBALL', serie1: '8', serie2: '10', serie3: '12', nota1: 'MANTENER 3 SEG.', nota2: 'LENTO' },
        { id: 'ex5', orden: 5, ejercicio: 'ABDOMINAL CRUZADOS', serie1: '8', serie2: '10', serie3: '12', nota1: 'X LADO', nota2: 'MANTENER 3 SEG.' },
        { id: 'ex6', orden: 6, ejercicio: 'EXTENSION LUMBAR', serie1: '8', serie2: '10', serie3: '12', nota1: 'MANTENER 3 SEG.', nota2: 'CONTRAER GLUTEOS PRIMERO' },
        { id: 'ex7', orden: 7, ejercicio: 'ESTOCADA BULGARA DERECHA', serie1: '10 a 15', serie2: '10 a 15', serie3: '0', nota1: 'FLEXION Y MANTENER 3 SEG.', nota2: '10 -15 KG' },
        { id: 'ex8', orden: 8, ejercicio: 'ESTOCADA BULGARA IZQUIERDA', serie1: '10 a 15', serie2: '10 a 15', serie3: '0', nota1: 'FLEXION Y MANTENER 3 SEG.', nota2: '10 -15 KG' },
        { id: 'ex9', orden: 9, ejercicio: 'CAMILLA CUADRICEPS ALTERNADO', serie1: '10 a 15', serie2: '10 a 15', serie3: '0', nota1: 'FLEXION Y MANTENER 3 SEG.', nota2: '3-4 PLACAS' },
        { id: 'ex10', orden: 10, ejercicio: 'SENTADILLA PISTOLA DERECHA', serie1: '10 a 15', serie2: '10 a 15', serie3: '0', nota1: 'BAJAR DESPACIO EN 5 SEG.', nota2: '' },
        { id: 'ex11', orden: 11, ejercicio: 'SENTADILLA PISTOLA IZQUIERDA', serie1: '10 a 15', serie2: '10 a 15', serie3: '0', nota1: 'BAJAR DESPACIO EN 5 SEG.', nota2: '' },
        { id: 'ex12', orden: 12, ejercicio: 'SENTADILLA LATERAL + ISOMETRIA', serie1: '10 a 15', serie2: '10 a 15', serie3: '0', nota1: 'FLEXION Y MANTENER 5 SEG.', nota2: 'DESCANSO 3 MIN.' },
        { id: 'ex13', orden: 13, ejercicio: 'APERTURA HOMBROS DECK', serie1: '10 a 15', serie2: '10 a 15', serie3: '0', nota1: 'CARGA BAJA', nota2: '' },
        { id: 'ex14', orden: 14, ejercicio: 'DORSAL POLEA POR DELANTE', serie1: '10 a 15', serie2: '10 a 15', serie3: '0', nota1: 'CARGA BAJA', nota2: '' },
        { id: 'ex15', orden: 15, ejercicio: 'REMO POLEA EN SUPINO', serie1: '10 a 15', serie2: '10 a 15', serie3: '0', nota1: 'CARGA BAJA', nota2: '' },
        { id: 'ex16', orden: 16, ejercicio: 'VUELOS ACOSTADO BANCA', serie1: '10 a 15', serie2: '10 a 15', serie3: '0', nota1: 'DISCOS 1.25 KG. O 2.5 KG.', nota2: '' },
        { id: 'ex17', orden: 17, ejercicio: 'DOMINADAS CON ELASTICO', serie1: '10 a 15', serie2: '10 a 15', serie3: '0', nota1: 'ELASTICO ROJO', nota2: '' },
        { id: 'ex18', orden: 18, ejercicio: 'BRAZADAS ELASTICO', serie1: '30', serie2: '30', serie3: '0', nota1: 'ELASTICO AMARILLO', nota2: 'DESCANSO 3 MIN.' }
    ].sort((a, b) => a.orden - b.orden)
  }
];
