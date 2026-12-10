import Swal from 'sweetalert2';

export function showSuccess(title, text = '') {
  return Swal.fire({
    icon: 'success',
    title,
    text,
    confirmButtonColor: '#0284c7',
    timer: 2200,
    showConfirmButton: false,
  });
}

export function showError(title, text = '') {
  return Swal.fire({
    icon: 'error',
    title,
    text,
    confirmButtonColor: '#0284c7',
  });
}

export async function confirmAction(title, text) {
  const result = await Swal.fire({
    icon: 'warning',
    title,
    text,
    showCancelButton: true,
    confirmButtonColor: '#dc2626',
    cancelButtonColor: '#64748b',
    confirmButtonText: 'Sí, cancelar cita',
    cancelButtonText: 'Volver',
  });
  return result.isConfirmed;
}