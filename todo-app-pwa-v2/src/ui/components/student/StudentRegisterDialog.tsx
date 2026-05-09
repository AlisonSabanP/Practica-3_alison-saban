import { useEffect, useState } from 'react';

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onRegister: (name: string, studentKey: string) => Promise<void>;
}

export default function StudentRegisterDialog({
  isOpen,
  onClose,
  onRegister,
}: Props) {
  const [name, setName] = useState('');
  const [studentKey, setStudentKey] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      await onRegister(name.trim(), studentKey.trim());
      setName('');
      setStudentKey('');
      onClose();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error al registrar. Verifica tu conexión.';
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50 px-4 animate-in fade-in duration-300"
      role="presentation"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      style={{
        background: 'rgba(0, 0, 0, 0.4)',
        backdropFilter: 'blur(8px)',
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="register-dialog-title"
        className="w-full max-w-sm bg-base-100 rounded-[32px] p-8 shadow-2xl animate-in zoom-in-95 duration-300 relative border border-base-content/5"
      >
        <button
          type="button"
          onClick={onClose}
          className="btn btn-ghost btn-circle btn-sm absolute right-4 top-4 opacity-40 hover:opacity-100"
        >
          ✕
        </button>

        <div className="text-center mb-8">
          <div className="bg-primary/10 text-primary w-16 h-16 rounded-3xl flex items-center justify-center mx-auto mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
            </svg>
          </div>
          <h2 id="register-dialog-title" className="text-2xl font-bold text-base-content">
            Crear Perfil
          </h2>
          <p className="text-sm text-base-content/50 mt-1">Ingresa tus datos para empezar</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="form-control">
            <label className="label py-1">
              <span className="label-text font-bold text-xs uppercase tracking-wider text-base-content/40">Nombre Completo</span>
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej. Juan Pérez"
              className="input input-bordered w-full rounded-2xl bg-base-200/50 border-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
            />
          </div>

          <div className="form-control">
            <label className="label py-1">
              <span className="label-text font-bold text-xs uppercase tracking-wider text-base-content/40">Matrícula / Clave</span>
            </label>
            <input
              type="text"
              required
              value={studentKey}
              onChange={(e) => setStudentKey(e.target.value)}
              placeholder="Ej. 2024-001"
              className="input input-bordered w-full rounded-2xl bg-base-200/50 border-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
            />
          </div>

          {error && (
            <div className="alert alert-error rounded-2xl py-3 text-sm font-bold shadow-lg shadow-error/10">
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className={`btn btn-primary w-full rounded-2xl normal-case font-bold text-lg shadow-lg shadow-primary/20 mt-4 h-14
              ${isSubmitting ? 'loading' : 'hover:scale-[1.02] active:scale-95 transition-all'}`}
          >
            {isSubmitting ? "Guardando..." : "Guardar Perfil"}
          </button>
        </form>
      </div>
    </div>
  )
}
