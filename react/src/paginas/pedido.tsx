import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { total, useCarrito } from '../carrito';
import { precio } from '../comun/precio';

const VACIO = { nombre: '', correo: '', direccion: '' };
const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Pedido() {
  const aPagar = useCarrito(total);
  const vaciar = useCarrito((c) => c.vaciar);
  const [enviado, setEnviado] = useState(false);
  const { register, handleSubmit, reset, formState } = useForm({
    defaultValues: VACIO,
    mode: 'onTouched',
  });
  const { errors } = formState;

  const pagar = handleSubmit(async () => {
    setEnviado(true);
    vaciar();
    reset();
  });

  return (
    <>
      <h1>Tu pedido: {precio(aPagar)}</h1>
      {enviado && (
        <p className="aviso" data-qa="enviado">
          ✓ Pedido enviado
        </p>
      )}
      <form className="formulario" onSubmit={pagar} noValidate>
        <label>
          Nombre
          <input
            data-qa="nombre"
            {...register('nombre', { required: 'Escribe tu nombre' })}
          />
          {errors.nombre && <small>{errors.nombre.message}</small>}
        </label>
        <label>
          Correo
          <input
            type="email"
            data-qa="correo"
            {...register('correo', {
              required: 'Escribe tu correo',
              pattern: {
                value: CORREO,
                message: 'Ese correo no es válido',
              },
            })}
          />
          {errors.correo && <small>{errors.correo.message}</small>}
        </label>
        <label>
          Dirección
          <input
            data-qa="direccion"
            {...register('direccion', {
              required: 'Escribe tu dirección',
              minLength: { value: 5, message: 'Mínimo 5 letras' },
            })}
          />
          {errors.direccion && <small>{errors.direccion.message}</small>}
        </label>
        <button type="submit" className="primario" data-qa="pagar">
          Pagar
        </button>
      </form>
    </>
  );
}
